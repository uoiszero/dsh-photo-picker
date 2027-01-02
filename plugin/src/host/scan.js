import { open } from 'node:fs/promises'
import { nanoid } from 'nanoid'
import exifr from 'exifr'

const EXIF_FIELDS = [
  'DateTimeOriginal', 'CreateDate', 'Make', 'Model', 'LensModel',
  'Orientation', 'ExifImageWidth', 'ExifImageHeight', 'ImageWidth', 'ImageHeight',
]
const EXIF_HEAD_BYTES = 1024 * 1024
const SCAN_CONCURRENCY = 4

function toMs(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.getTime()
  if (typeof value === 'string') {
    const parsed = Date.parse(value)
    return Number.isNaN(parsed) ? null : parsed
  }
  return null
}

/** 只读文件头 1MiB 交给 exifr，避免大 RAW 为取几个 EXIF 字段整文件读盘。 */
async function readHead(filePath, length) {
  const handle = await open(filePath, 'r')
  try {
    const buffer = Buffer.allocUnsafe(length)
    const { bytesRead } = await handle.read(buffer, 0, length, 0)
    return buffer.subarray(0, bytesRead)
  } finally {
    await handle.close()
  }
}

async function readExif(filePath, parse = exifr.parse) {
  try {
    const head = await readHead(filePath, EXIF_HEAD_BYTES)
    const parsed = await parse(head, { pick: EXIF_FIELDS, chunked: false })
    // 只认带拍摄时间的完整头部结果；仅解析出机型但缺时间的半截结果仍回退整文件。
    if (parsed !== null && parsed !== undefined
      && (parsed.DateTimeOriginal !== undefined || parsed.CreateDate !== undefined)) {
      return parsed
    }
  } catch {
    // 截断的头部解析失败（HEIC EXIF 可能在文件后部），走整文件回退。
  }
  try {
    // Node 26 + exifr 7.1.3: chunked reader opens a FileHandle and calls
    // fh.stat(string), which throws before close; GC then aborts the host.
    // Non-chunked mode uses readFile and avoids the FileHandle entirely.
    return await parse(filePath, { pick: EXIF_FIELDS, chunked: false }) ?? {}
  } catch {
    return {}
  }
}

/** L0 扫描：把源目录里的照片写进 photos 表（不读取全量像素）。 */
export async function scanProject({ db, projectId, source, onProgress = () => {} }) {
  const stageId = nanoid()
  const now = Date.now()
  db.prepare(`INSERT INTO stage_runs (id, project_id, stage, status, started_at)
              VALUES (?, ?, 'scan', 'running', ?)`).run(stageId, projectId, now)

  const insert = db.prepare(`
    INSERT INTO photos (id, project_id, rel_path, size_bytes, mtime_ms, format,
                        width, height, orientation, taken_at, camera, lens, state, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ok', ?)
    ON CONFLICT(project_id, rel_path) DO UPDATE SET
      size_bytes = excluded.size_bytes,
      mtime_ms = excluded.mtime_ms,
      format = excluded.format,
      width = COALESCE(excluded.width, photos.width),
      height = COALESCE(excluded.height, photos.height),
      orientation = COALESCE(excluded.orientation, photos.orientation),
      taken_at = COALESCE(excluded.taken_at, photos.taken_at),
      camera = COALESCE(excluded.camera, photos.camera),
      lens = COALESCE(excluded.lens, photos.lens)
  `)

  const items = []
  for await (const item of source.walk()) items.push(item)

  let photos = 0
  let skipped = 0
  let errors = 0
  let cursor = 0

  const worker = async () => {
    while (true) {
      const index = cursor
      cursor += 1
      if (index >= items.length) return
      const item = items[index]
      if (item.format === undefined) {
        skipped += 1
        continue
      }
      try {
        const info = await source.stat(item.relPath)
        const exif = await readExif(source.absolute(item.relPath))
        const width = exif.ExifImageWidth ?? exif.ImageWidth ?? null
        const height = exif.ExifImageHeight ?? exif.ImageHeight ?? null
        insert.run(
          nanoid(), projectId, item.relPath, info.size, info.mtimeMs, item.format,
          width, height, exif.Orientation ?? null,
          toMs(exif.DateTimeOriginal ?? exif.CreateDate),
          exif.Model ?? exif.Make ?? null, exif.LensModel ?? null, Date.now(),
        )
        photos += 1
        onProgress({ stage: 'scan', done: photos, total: null, relPath: item.relPath })
      } catch (error) {
        errors += 1
        db.prepare(`INSERT INTO errors (id, project_id, stage, code, message, created_at)
                    VALUES (?, ?, 'scan', 'SCAN_ITEM_FAILED', ?, ?)`)
          .run(nanoid(), projectId, String(error?.message ?? error), Date.now())
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(SCAN_CONCURRENCY, Math.max(items.length, 1)) }, worker))

  const finished = Date.now()
  const stats = { photos, skipped, errors, durationMs: finished - now }
  db.prepare(`UPDATE stage_runs SET status = 'done', stats_json = ?, finished_at = ?
              WHERE id = ?`).run(JSON.stringify(stats), finished, stageId)
  db.prepare(`UPDATE projects SET status = 'scanned', updated_at = ? WHERE id = ?`)
    .run(finished, projectId)
  return stats
}
