// 真实 ARW/ORF 验收：PP_RAW_DIR=<目录> npm run acceptance:raw
// 未提供目录时直接跳过（退出 0），不纳入 verify；不修改源目录。
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { ProjectStore } from '../plugin/src/host/projects.js'
import { LocalSource } from '../plugin/src/host/source.js'
import { scanProject } from '../plugin/src/host/scan.js'
import { preprocessProject } from '../plugin/src/host/preprocess.js'

const sourcePath = process.argv[2] ?? process.env.PP_RAW_DIR ?? ''
if (sourcePath === '' || !existsSync(sourcePath)) {
  console.log('SKIP: set PP_RAW_DIR (or pass a directory) to run the real ARW/ORF acceptance.')
  process.exit(0)
}

function listRawFiles(dir) {
  const out = []
  const stack = ['']
  while (stack.length > 0) {
    const rel = stack.pop()
    const entries = readdirSync(path.join(dir, rel), { withFileTypes: true })
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue
      const childRel = rel === '' ? entry.name : path.join(rel, entry.name)
      if (entry.isDirectory()) stack.push(childRel)
      else if (entry.isFile() && /\.(arw|orf)$/i.test(entry.name)) out.push(childRel)
    }
  }
  return out.sort()
}

function sha256(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex')
}

const rawFiles = listRawFiles(sourcePath)
assert.ok(rawFiles.length > 0, `no .arw/.orf files found under ${sourcePath}`)
const before = new Map(rawFiles.map(rel => [rel, sha256(path.join(sourcePath, rel))]))

const base = mkdtempSync(path.join(tmpdir(), 'pp-accept-raw-'))
const store = new ProjectStore({
  dshHome: path.join(base, 'dsh'),
  workspaceRoot: path.join(base, 'work'),
})

try {
  const project = await store.create({ source: { kind: 'local', path: sourcePath }, name: 'acceptance-raw' })
  const { db } = await store.open(project.id)
  const source = new LocalSource(project.sourcePath)

  const scan = await scanProject({ db, projectId: project.id, source })
  console.log('scan', scan)

  const pre = await preprocessProject({
    db,
    projectId: project.id,
    sourceRoot: project.sourcePath,
    workspaceDir: project.workspaceDir,
    onProgress: event => {
      if (event.phase === 'derive' && event.done !== undefined && event.done === event.total) {
        console.log('preprocess progress', { done: event.done, total: event.total, etaMs: event.etaMs })
      }
    },
  })
  console.log('preprocess', {
    durationMs: pre.durationMs,
    concurrency: pre.concurrency,
    groups: pre.groups,
    errors: pre.errors,
    byFormat: pre.byFormat,
    sources: pre.sources,
  })

  const rows = db.prepare(`
    SELECT rel_path, format, state, width, height, thumb_path, error FROM photos WHERE project_id = ?
  `).all(project.id)
  const raws = rows.filter(row => /\.(arw|orf)$/i.test(row.rel_path))
  assert.equal(raws.length, rawFiles.length, 'all RAW files should be scanned')

  const failures = raws.filter(row => row.state === 'unreadable'
    || !(row.width > 0) || !(row.height > 0)
    || row.thumb_path === null
    || !existsSync(path.join(project.workspaceDir, row.thumb_path)))
  if (failures.length > 0) {
    console.error('RAW failures:', failures.map(row => ({
      rel_path: row.rel_path, format: row.format, state: row.state,
      width: row.width, height: row.height, error: row.error,
    })))
  }
  assert.equal(failures.length, 0, `${failures.length} of ${raws.length} ARW/ORF files failed preprocessing`)

  for (const rel of rawFiles) {
    const after = sha256(path.join(sourcePath, rel))
    assert.equal(after, before.get(rel), `source file changed: ${rel}`)
    assert.equal(statSync(path.join(sourcePath, rel)).size > 0, true)
  }

  const counts = pre.counts
  console.log('PASS', {
    rawFiles: raws.length,
    counts,
    avgMsByFormat: Object.fromEntries(Object.entries(pre.byFormat ?? {}).map(([key, value]) => [key, value.avgMs])),
    workspace: project.workspaceDir,
  })
  db.close()
} finally {
  rmSync(base, { recursive: true, force: true })
}
