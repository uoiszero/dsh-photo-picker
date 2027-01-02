import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { openDb } from '../src/host/db.js'
import { LocalSource } from '../src/host/source.js'
import { scanProject } from '../src/host/scan.js'
import { defaultConcurrency, preprocessProject } from '../src/host/preprocess.js'

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

function fakeDerived(content) {
  const hex = createHash('sha1').update(content).digest('hex').slice(0, 16)
  return {
    thumb: Buffer.from(`thumb:${content}`),
    width: 3000,
    height: 2000,
    dhash: hex,
    blurScore: 100,
    clipLow: 0,
    clipHigh: 0,
    source: 'sharp',
  }
}

async function setup(names, contents = {}) {
  const base = mkdtempSync(path.join(tmpdir(), 'pp-pre-par-'))
  const photos = path.join(base, 'photos')
  const workspace = path.join(base, 'work')
  mkdirSync(photos, { recursive: true })
  mkdirSync(workspace, { recursive: true })
  for (const name of names) writeFileSync(path.join(photos, name), contents[name] ?? `content:${name}`)
  const db = openDb(workspace)
  db.prepare(`INSERT INTO projects (id, name, workspace_dir, source_kind, source_path, created_at, updated_at)
              VALUES ('p1', 'p', ?, 'local', ?, 0, 0)`).run(workspace, photos)
  await scanProject({ db, projectId: 'p1', source: new LocalSource(photos) })
  return { base, photos, workspace, db }
}

function states(db) {
  return Object.fromEntries(
    db.prepare('SELECT rel_path, state FROM photos WHERE project_id = ?').all('p1')
      .map(row => [row.rel_path, row.state]),
  )
}

test('preprocess decodes with a bounded concurrent pool and records format stats', async () => {
  const { base, photos, workspace, db } = await setup(['a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'])
  let active = 0
  let maxActive = 0
  const decode = async (input, options) => {
    assert.equal(Buffer.isBuffer(input), true)
    assert.equal(options.format, 'jpeg')
    active += 1
    maxActive = Math.max(maxActive, active)
    await sleep(25)
    active -= 1
    return fakeDerived(input.toString())
  }
  const events = []
  const stats = await preprocessProject({
    db, projectId: 'p1', sourceRoot: photos, workspaceDir: workspace,
    onProgress: event => events.push(event), concurrency: 2, decode,
  })
  assert.equal(maxActive, 2)
  assert.equal(stats.photos, 6)
  assert.equal(stats.errors, 0)
  assert.equal(stats.concurrency, 2)
  assert.equal(stats.byFormat.jpeg.count, 6)
  assert.ok(stats.byFormat.jpeg.avgMs >= 0)
  assert.equal(stats.sources.sharp, 6)
  assert.deepEqual(Object.values(states(db)), ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'])
  const derive = events.filter(event => event.phase === 'derive')
  assert.ok(derive.length >= 1)
  const last = derive[derive.length - 1]
  assert.equal(last.done, 6)
  assert.equal(last.total, 6)
  assert.equal(last.etaMs, 0)
  assert.ok(typeof last.elapsedMs === 'number')
  assert.ok(last.rate > 0)
  db.close()
  rmSync(base, { recursive: true, force: true })
})

test('out-of-order completions still keep the deterministic first-path duplicate', async () => {
  const same = 'identical-bytes'
  const { base, photos, workspace, db } = await setup(['a.jpg', 'b.jpg'], { 'a.jpg': same, 'b.jpg': same })
  let calls = 0
  const decode = async input => {
    calls += 1
    await sleep(calls === 1 ? 40 : 5)
    return fakeDerived(input.toString())
  }
  const stats = await preprocessProject({
    db, projectId: 'p1', sourceRoot: photos, workspaceDir: workspace, concurrency: 2, decode,
  })
  assert.equal(calls, 2)
  assert.equal(stats.counts.filtered_dup, 1)
  const map = states(db)
  assert.equal(map['a.jpg'], 'ok')
  assert.equal(map['b.jpg'], 'filtered_dup')
  db.close()
  rmSync(base, { recursive: true, force: true })
})

test('a bad photo is isolated and unreadable rows are retried on rerun', async () => {
  const { base, photos, workspace, db } = await setup(['a.jpg', 'b.jpg', 'c.jpg'])
  const failing = async input => {
    const content = input.toString()
    if (content.endsWith(':b.jpg')) throw new Error('RAW_DECODE_FAILED: corrupt sample')
    return fakeDerived(content)
  }
  const first = await preprocessProject({
    db, projectId: 'p1', sourceRoot: photos, workspaceDir: workspace, concurrency: 2, decode: failing,
  })
  assert.equal(first.errors, 1)
  const map = states(db)
  assert.equal(map['a.jpg'], 'ok')
  assert.equal(map['b.jpg'], 'unreadable')
  assert.equal(map['c.jpg'], 'ok')
  const errorRow = db.prepare("SELECT message FROM errors WHERE code = 'IMAGE_DECODE_FAILED'").get()
  assert.match(errorRow.message, /b\.jpg: RAW_DECODE_FAILED: corrupt sample/)
  const stored = db.prepare("SELECT error FROM photos WHERE rel_path = 'b.jpg'").get()
  assert.match(stored.error, /corrupt sample/)

  const second = await preprocessProject({
    db, projectId: 'p1', sourceRoot: photos, workspaceDir: workspace, concurrency: 2, decode: fakeDerived,
  })
  assert.equal(second.photos, 1)
  assert.equal(second.retried, 1)
  assert.equal(second.errors, 0)
  assert.equal(second.counts.ok, 3)
  assert.equal(states(db)['b.jpg'], 'ok')
  assert.equal(db.prepare("SELECT error FROM photos WHERE rel_path = 'b.jpg'").get().error, null)
  db.close()
  rmSync(base, { recursive: true, force: true })
})

test('preprocess pauses on abort, keeps finished work, and resumes the rest', async () => {
  const { base, photos, workspace, db } = await setup(['a.jpg', 'b.jpg', 'c.jpg', 'd.jpg'])
  const controller = new AbortController()
  let calls = 0
  const decode = async input => {
    calls += 1
    if (calls === 1) controller.abort()
    await sleep(15)
    return fakeDerived(input.toString())
  }
  const paused = await preprocessProject({
    db, projectId: 'p1', sourceRoot: photos, workspaceDir: workspace,
    concurrency: 1, decode, signal: controller.signal,
  })
  assert.equal(paused.paused, true)
  assert.equal(paused.done, 1)
  assert.equal(calls, 1)
  const stage = db.prepare("SELECT status FROM stage_runs WHERE stage = 'preprocess' ORDER BY started_at DESC LIMIT 1").get()
  assert.equal(stage.status, 'paused')
  assert.equal(db.prepare("SELECT status FROM projects WHERE id = 'p1'").get().status, 'paused')
  const remaining = db.prepare('SELECT COUNT(*) AS n FROM photos WHERE dhash IS NULL').get().n
  assert.equal(remaining, 3)
  assert.equal(states(db)['a.jpg'], 'ok')

  const resumed = await preprocessProject({
    db, projectId: 'p1', sourceRoot: photos, workspaceDir: workspace, concurrency: 2, decode: fakeDerived,
  })
  assert.equal(resumed.photos, 3)
  assert.equal(resumed.errors, 0)
  assert.equal(resumed.counts.ok, 4)
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM photos WHERE dhash IS NULL').get().n, 0)
  db.close()
  rmSync(base, { recursive: true, force: true })
})

test('defaultConcurrency honors the environment override', () => {
  const previous = process.env.PP_PREPROCESS_CONCURRENCY
  try {
    process.env.PP_PREPROCESS_CONCURRENCY = '3'
    assert.equal(defaultConcurrency(), 3)
    delete process.env.PP_PREPROCESS_CONCURRENCY
    assert.ok(defaultConcurrency() >= 2 && defaultConcurrency() <= 4)
  } finally {
    if (previous === undefined) delete process.env.PP_PREPROCESS_CONCURRENCY
    else process.env.PP_PREPROCESS_CONCURRENCY = previous
  }
})
