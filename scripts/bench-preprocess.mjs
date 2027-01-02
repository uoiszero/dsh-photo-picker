// 预处理吞吐基准：npm run bench:preprocess
// 默认生成 200 张 3000×2000 噪声 JPEG；PP_BENCH_DIR=<目录> 可直接测已有目录（只读）。
// PP_BENCH_COUNT 控制生成数量，PP_PREPROCESS_CONCURRENCY 可覆盖并发。
import sharp from 'sharp'
import { existsSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { ProjectStore } from '../plugin/src/host/projects.js'
import { LocalSource } from '../plugin/src/host/source.js'
import { scanProject } from '../plugin/src/host/scan.js'
import { preprocessProject } from '../plugin/src/host/preprocess.js'

const count = Number.parseInt(process.env.PP_BENCH_COUNT ?? '200', 10)
const base = mkdtempSync(path.join(tmpdir(), 'pp-bench-'))
const generatedDir = path.join(base, 'photos')
const existing = process.env.PP_BENCH_DIR ?? ''
const sourcePath = existing !== '' && existsSync(existing) ? existing : generatedDir

async function generate() {
  mkdirSync(generatedDir, { recursive: true })
  const width = 3000
  const height = 2000
  for (let index = 0; index < count; index++) {
    const data = Buffer.allocUnsafe(width * height * 3)
    let state = (index + 1) * 2654435761 >>> 0
    for (let i = 0; i < data.length; i += 3) {
      state = (state * 1664525 + 1013904223) >>> 0
      data[i] = state & 0xff
      data[i + 1] = (state >>> 8) & 0xff
      data[i + 2] = (state >>> 16) & 0xff
    }
    await sharp(data, { raw: { width, height, channels: 3 } })
      .jpeg({ quality: 88 })
      .toFile(path.join(generatedDir, `bench-${String(index).padStart(4, '0')}.jpg`))
  }
}

try {
  if (sourcePath === generatedDir) {
    console.log(`generating ${count} JPEGs...`)
    await generate()
  } else {
    console.log(`using existing directory: ${sourcePath}`)
  }

  const store = new ProjectStore({
    dshHome: path.join(base, 'dsh'),
    workspaceRoot: path.join(base, 'work'),
  })
  const project = await store.create({ source: { kind: 'local', path: sourcePath }, name: 'bench' })
  const { db } = await store.open(project.id)

  const scanStarted = Date.now()
  const scan = await scanProject({ db, projectId: project.id, source: new LocalSource(project.sourcePath) })
  const scanMs = Date.now() - scanStarted

  const preStarted = Date.now()
  const pre = await preprocessProject({
    db,
    projectId: project.id,
    sourceRoot: project.sourcePath,
    workspaceDir: project.workspaceDir,
  })
  const preMs = Date.now() - preStarted

  console.log(JSON.stringify({
    photos: scan.photos,
    scanMs,
    preprocessMs: preMs,
    photosPerMinute: pre.photos > 0 ? Math.round(pre.photos / (preMs / 60000)) : 0,
    concurrency: pre.concurrency,
    errors: pre.errors,
    byFormat: pre.byFormat,
    sources: pre.sources,
    counts: pre.counts,
  }, null, 2))
  db.close()
} finally {
  if (process.env.PP_BENCH_KEEP === '1') console.log(`kept: ${base}`)
  else rmSync(base, { recursive: true, force: true })
}
