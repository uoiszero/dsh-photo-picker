import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import path from 'node:path'
import { nanoid } from 'nanoid'
import { fromPortablePath } from './platform.js'
import { deriveImage } from './images.js'
import { formatOf } from './source.js'

const MIN_PIXELS = 2_000_000
const BLUR_MIN = 40
const MAX_GROUP_WINDOW_SECONDS = 120
const MAX_BUFFER_BYTES = 256 * 1024 * 1024
const PROGRESS_INTERVAL_MS = 200
const COMMIT_BATCH = 25
const COMMIT_INTERVAL_MS = 250

/** 默认并发：8 核及以上 4，4 核 2；环境变量可覆盖（测试/基准用）。 */
export function defaultConcurrency() {
  const override = Number.parseInt(process.env.PP_PREPROCESS_CONCURRENCY ?? '', 10)
  if (Number.isFinite(override) && override > 0) return Math.min(override, 16)
  return Math.max(2, Math.min(4, Math.floor(availableParallelism() / 2)))
}

function sha256File(filePath) {
  return new Promise((resolve, reject) => {
    const hash = createHash('sha256')
    createReadStream(filePath)
      .on('data', chunk => hash.update(chunk))
      .on('error', reject)
      .on('end', () => resolve(hash.digest('hex')))
  })
}

class UnionFind {
  constructor(size) {
    this.parent = Array.from({ length: size }, (_, i) => i)
    this.rank = new Array(size).fill(0)
  }
  find(x) {
    let root = x
    while (this.parent[root] !== root) root = this.parent[root]
    while (this.parent[x] !== x) {
      const next = this.parent[x]
      this.parent[x] = root
      x = next
    }
    return root
  }
  union(a, b) {
    const ra = this.find(a)
    const rb = this.find(b)
    if (ra === rb) return
    if (this.rank[ra] < this.rank[rb]) {
      this.parent[ra] = rb
    } else if (this.rank[ra] > this.rank[rb]) {
      this.parent[rb] = ra
    } else {
      this.parent[rb] = ra
      this.rank[ra] += 1
    }
  }
}

function recordError(db, projectId, code, message) {
  db.prepare(`INSERT INTO errors (id, project_id, stage, code, message, created_at)
              VALUES (?, ?, 'preprocess', ?, ?, ?)`)
    .run(nanoid(), projectId, code, message, Date.now())
}

const POPCOUNT = Array.from({ length: 256 }, (_, value) => {
  let count = 0
  for (let bits = value; bits > 0; bits >>= 1) count += bits & 1
  return count
})

/** dHash 十六进制 → 两个 32 位整数，分组比较时避免反复构造 BigInt。 */
function hashWords(hex) {
  const value = BigInt(`0x${hex}`)
  return [Number(value & 0xffffffffn), Number((value >> 32n) & 0xffffffffn)]
}

function hammingWords(a, b) {
  let x = (a[0] ^ b[0]) >>> 0
  let y = (a[1] ^ b[1]) >>> 0
  let count = 0
  for (let i = 0; i < 4; i++) {
    count += POPCOUNT[x & 0xff] + POPCOUNT[y & 0xff]
    x >>>= 8
    y >>>= 8
  }
  return count
}

async function deriveOne(row, { sourceRoot, workspaceDir, decode }) {
  try {
    const absolute = fromPortablePath(sourceRoot, row.rel_path)
    const format = row.format ?? formatOf(row.rel_path)

    // 一次读盘同时服务哈希与解码；超过 256MB 的超大文件才退回流式哈希。
    let buffer = null
    let sha
    const hashStarted = Date.now()
    if (Number(row.size_bytes ?? 0) > MAX_BUFFER_BYTES) {
      sha = await sha256File(absolute)
    } else {
      buffer = await readFile(absolute)
      sha = createHash('sha256').update(buffer).digest('hex')
    }
    const hashMs = Date.now() - hashStarted

    const deriveStarted = Date.now()
    const derived = await decode(buffer ?? absolute, { format })
    const thumbPath = `thumbs/${row.id}.webp`
    await writeFile(fromPortablePath(workspaceDir, thumbPath), derived.thumb)

    return {
      row,
      sha,
      thumbPath,
      derived: {
        width: derived.width,
        height: derived.height,
        dhash: derived.dhash,
        blurScore: derived.blurScore,
        clipLow: derived.clipLow,
        clipHigh: derived.clipHigh,
        source: derived.source,
      },
      hashMs,
      deriveMs: Date.now() - deriveStarted,
    }
  } catch (error) {
    return { row, error: String(error?.message ?? error) }
  }
}

/**
 * L1 预处理：精确去重 → 解码派生 → 技术过滤 → 分组。
 * 解码/派生按固定并发池执行，结果按 rel_path 顺序落库以保持去重确定性；
 * 支持暂停/取消（signal）与失败项重试（重跑会带上 unreadable）。
 */
export async function preprocessProject({
  db, projectId, sourceRoot, workspaceDir,
  onProgress = () => {}, blurMin = BLUR_MIN, blurPercentile = 0.05,
  signal = null, concurrency = defaultConcurrency(), decode = deriveImage,
}) {
  const stageId = nanoid()
  const startedAt = Date.now()
  db.prepare(`INSERT INTO stage_runs (id, project_id, stage, status, started_at)
              VALUES (?, ?, 'preprocess', 'running', ?)`).run(stageId, projectId, startedAt)

  await mkdir(path.join(workspaceDir, 'thumbs'), { recursive: true })

  const seen = new Map()
  for (const row of db.prepare('SELECT id, sha256 FROM photos WHERE project_id = ? AND sha256 IS NOT NULL').all(projectId)) {
    if (row.sha256 !== null) seen.set(row.sha256, row.id)
  }

  const pending = db.prepare(`
    SELECT id, rel_path, format, size_bytes, state FROM photos
    WHERE project_id = ? AND state IN ('ok', 'unreadable') AND dhash IS NULL
    ORDER BY rel_path
  `).all(projectId)
  const total = pending.length
  const retried = pending.filter(row => row.state === 'unreadable').length

  const updateOk = db.prepare(`
    UPDATE photos SET state = 'ok', error = NULL, sha256 = ?, width = ?, height = ?, dhash = ?,
      blur_score = ?, clip_low = ?, clip_high = ?, thumb_path = ?
    WHERE id = ?
  `)
  const updateDup = db.prepare("UPDATE photos SET state = 'filtered_dup', error = NULL, sha256 = ? WHERE id = ?")
  const updateFailed = db.prepare("UPDATE photos SET state = 'unreadable', error = ? WHERE id = ?")
  const insertError = db.prepare(`INSERT INTO errors (id, project_id, stage, code, message, created_at)
                                  VALUES (?, ?, 'preprocess', 'IMAGE_DECODE_FAILED', ?, ?)`)

  let done = 0
  let failed = 0
  let lastProgress = 0
  let lastCommit = Date.now()
  const ops = []
  const formatStats = new Map()
  const sources = { preview: 0, demosaic: 0, sharp: 0, platform: 0 }

  function formatStat(format) {
    const key = format ?? 'unknown'
    let stat = formatStats.get(key)
    if (stat === undefined) {
      stat = { count: 0, errors: 0, totalMs: 0 }
      formatStats.set(key, stat)
    }
    return stat
  }

  function flushOps() {
    if (ops.length === 0) return
    db.exec('BEGIN')
    try {
      for (const op of ops) op()
      db.exec('COMMIT')
    } catch (error) {
      db.exec('ROLLBACK')
      throw error
    }
    ops.length = 0
    lastCommit = Date.now()
  }

  function report(force = false) {
    const now = Date.now()
    if (!force && now - lastProgress < PROGRESS_INTERVAL_MS) return
    lastProgress = now
    const elapsedMs = now - startedAt
    const rate = done > 0 && elapsedMs > 0 ? done / (elapsedMs / 1000) : 0
    const etaMs = done > 0 && done < total ? Math.round((elapsedMs / done) * (total - done)) : 0
    onProgress({ stage: 'preprocess', phase: 'derive', done, total, elapsedMs, etaMs, rate, errors: failed })
  }

  function applyOutcome(outcome) {
    const { row } = outcome
    const stat = formatStat(row.format ?? formatOf(row.rel_path))
    if (outcome.error === undefined) {
      const { sha, derived, thumbPath } = outcome
      if (seen.has(sha)) {
        ops.push(() => updateDup.run(sha, row.id))
        done += 1
        return
      }
      seen.set(sha, row.id)
      ops.push(() => updateOk.run(
        sha, derived.width, derived.height, derived.dhash, derived.blurScore,
        derived.clipLow, derived.clipHigh, thumbPath, row.id,
      ))
      stat.count += 1
      stat.totalMs += (outcome.hashMs ?? 0) + (outcome.deriveMs ?? 0)
      if (derived.source !== undefined && sources[derived.source] !== undefined) sources[derived.source] += 1
    } else {
      ops.push(() => updateFailed.run(outcome.error, row.id))
      ops.push(() => insertError.run(nanoid(), projectId, `${row.rel_path}: ${outcome.error}`, Date.now()))
      failed += 1
      stat.errors += 1
    }
    done += 1
  }

  // 固定并发池 + 按序消费：结果按 rel_path 顺序落库，重复判定与旧实现一致。
  const executing = new Map()
  const completed = new Map()
  let nextIndex = 0
  let processIndex = 0
  const startOne = index => {
    const row = pending[index]
    const promise = deriveOne(row, { sourceRoot, workspaceDir, decode })
      .then(result => { completed.set(index, result) })
      .catch(error => { completed.set(index, { row, error: String(error?.message ?? error) }) })
      .finally(() => { executing.delete(index) })
    executing.set(index, promise)
  }

  while (processIndex < total) {
    while (!signal?.aborted && nextIndex < total && executing.size < concurrency) startOne(nextIndex++)
    if (completed.has(processIndex)) {
      const outcome = completed.get(processIndex)
      completed.delete(processIndex)
      processIndex += 1
      applyOutcome(outcome)
      if (ops.length >= COMMIT_BATCH || Date.now() - lastCommit >= COMMIT_INTERVAL_MS) flushOps()
      report()
      continue
    }
    if (executing.size === 0) break
    await Promise.race(executing.values())
  }
  flushOps()
  report(true)

  const countsNow = () => Object.fromEntries(
    db.prepare('SELECT state, COUNT(*) AS n FROM photos WHERE project_id = ? GROUP BY state')
      .all(projectId).map(row => [row.state, row.n]),
  )

  if (signal?.aborted) {
    const now = Date.now()
    const byFormat = Object.fromEntries([...formatStats].map(([format, stat]) => [format, {
      count: stat.count, errors: stat.errors,
      avgMs: stat.count > 0 ? Math.round(stat.totalMs / stat.count) : 0,
    }]))
    const stats = {
      counts: countsNow(), groups: 0, durationMs: now - startedAt, concurrency,
      photos: total, done, errors: failed, retried, byFormat, sources, paused: true,
    }
    db.prepare(`UPDATE stage_runs SET status = 'paused', stats_json = ?, finished_at = ?
                WHERE id = ? AND status = 'running'`).run(JSON.stringify(stats), now, stageId)
    // 取消流程已经把项目标成 failed；暂停才写入 paused。
    db.prepare("UPDATE projects SET status = 'paused', updated_at = ? WHERE id = ? AND status != 'failed'")
      .run(now, projectId)
    return { paused: true, ...stats }
  }

  onProgress({ stage: 'preprocess', phase: 'filter', done: total, total })

  const scored = db.prepare(`
    SELECT id, width, height, blur_score, clip_low, clip_high FROM photos
    WHERE project_id = ? AND state = 'ok' AND dhash IS NOT NULL
  `).all(projectId)
  const sortedScores = scored.map(row => row.blur_score).sort((a, b) => a - b)
  const p5 = sortedScores[Math.floor(sortedScores.length * blurPercentile)] ?? 0

  const updateState = db.prepare('UPDATE photos SET state = ? WHERE id = ?')
  db.exec('BEGIN')
  try {
    for (const row of scored) {
      const pixels = (row.width ?? 0) * (row.height ?? 0)
      let state = 'ok'
      if (pixels < MIN_PIXELS) state = 'filtered_small'
      else if ((row.clip_high ?? 0) > 0.4 || (row.clip_low ?? 0) > 0.6) state = 'filtered_exposure'
      else if (p5 > 0 && row.blur_score < blurMin && row.blur_score <= p5) state = 'filtered_blur'
      if (state !== 'ok') updateState.run(state, row.id)
    }
    db.exec('COMMIT')
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }

  onProgress({ stage: 'preprocess', phase: 'group', done: total, total })

  db.prepare('DELETE FROM groups WHERE project_id = ?').run(projectId)
  db.prepare('UPDATE photos SET group_id = NULL WHERE project_id = ?').run(projectId)

  const survivors = db.prepare(`
    SELECT id, rel_path, taken_at, mtime_ms, dhash, blur_score FROM photos
    WHERE project_id = ? AND state = 'ok'
    ORDER BY COALESCE(taken_at, mtime_ms) ASC, rel_path ASC
  `).all(projectId)

  const uf = new UnionFind(survivors.length)
  const words = survivors.map(row => hashWords(row.dhash))
  const timeOf = row => Number(row.taken_at ?? row.mtime_ms ?? 0)
  for (let i = 0; i < survivors.length; i++) {
    for (let j = i + 1; j < survivors.length; j++) {
      const seconds = Math.abs(timeOf(survivors[j]) - timeOf(survivors[i])) / 1000
      if (seconds > MAX_GROUP_WINDOW_SECONDS) break
      const distance = hammingWords(words[i], words[j])
      const burst = seconds <= 2 && distance <= 12
      const scene = seconds <= 60 && distance <= 6
      if (burst || scene) uf.union(i, j)
    }
  }

  const buckets = new Map()
  survivors.forEach((row, index) => {
    const root = uf.find(index)
    const bucket = buckets.get(root) ?? []
    bucket.push({ ...row, index })
    buckets.set(root, bucket)
  })

  let groups = 0
  db.exec('BEGIN')
  try {
    for (const members of buckets.values()) {
      if (members.length < 2) continue
      groups += 1
      const groupId = nanoid()
      const times = members.map(timeOf)
      const representative = [...members].sort((a, b) => (b.blur_score ?? 0) - (a.blur_score ?? 0))[0]
      const kind = Math.max(...times) - Math.min(...times) <= 2000 ? 'burst' : 'scene'
      db.prepare(`INSERT INTO groups (id, project_id, kind, representative_photo_id, size, started_at, ended_at)
                  VALUES (?, ?, ?, ?, ?, ?, ?)`)
        .run(groupId, projectId, kind, representative.id, members.length, Math.min(...times), Math.max(...times))
      const update = db.prepare('UPDATE photos SET group_id = ? WHERE id = ?')
      for (const member of members) update.run(groupId, member.id)
    }
    db.exec('COMMIT')
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }

  const counts = countsNow()
  const finishedAt = Date.now()
  const byFormat = Object.fromEntries([...formatStats].map(([format, stat]) => [format, {
    count: stat.count, errors: stat.errors,
    avgMs: stat.count > 0 ? Math.round(stat.totalMs / stat.count) : 0,
  }]))
  const stats = {
    counts, groups, durationMs: finishedAt - startedAt, concurrency,
    photos: total, errors: failed, retried, byFormat, sources,
  }
  db.prepare(`UPDATE stage_runs SET status = 'done', stats_json = ?, finished_at = ?
              WHERE id = ?`).run(JSON.stringify(stats), finishedAt, stageId)
  db.prepare(`UPDATE projects SET status = 'preprocessed', updated_at = ? WHERE id = ?`)
    .run(finishedAt, projectId)
  return stats
}
