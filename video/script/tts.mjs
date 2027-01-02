#!/usr/bin/env node
// 分段配音工具：合成 / 局部重录 / ASR 自检 / 拼接
//
// 用法（在仓库根目录）：
//   node video/script/tts.mjs synth [--manifest=video/script/vo.json] [--force]
//   node video/script/tts.mjs redo <id>           # 同一句再录一版，自动选中新 take
//   node video/script/tts.mjs pick <id> <take>    # 切回旧 take
//   node video/script/tts.mjs check [id...]       # 用 ASR 回读，标出念错的段
//   node video/script/tts.mjs assemble [--gap=200] [--out=video/audio/vo.wav]
//   node video/script/tts.mjs list
//
// 需要环境变量 DEEPSEEK_API_KEY（platform.deepseek.com/api_keys）。
// manifest 里的 segments[].text 是唯一事实来源；音频与 take 记录落在 video/audio/seg/。

import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import path from 'node:path'

const TTS_URL = 'https://api.deepseek.com/v1/tools/tts'
const ASR_URL = 'https://api.deepseek.com/v1/tools/asr'

const root = path.resolve(import.meta.dirname, '..') // video/

const args = process.argv.slice(2)
const command = args[0]
const flags = new Map()
const positionals = []
for (const a of args.slice(1)) {
  if (!a.startsWith('--')) {
    positionals.push(a)
    continue
  }
  const body = a.slice(2)
  const eq = body.indexOf('=') // 只按第一个 = 切，值里可以有 =>
  flags.set(eq === -1 ? body : body.slice(0, eq), eq === -1 ? 'true' : body.slice(eq + 1))
}

const manifestPath = flags.has('manifest')
  ? path.resolve(flags.get('manifest'))
  : path.join(root, 'script', 'vo.json')

// 每个 manifest 一个命名空间，避免不同稿子复用段 id 时互相覆盖
const segDir = path.join(root, 'audio', 'seg', path.basename(manifestPath, '.json'))
const metaPath = path.join(segDir, 'index.json')

function fail(message) {
  console.error(`error: ${message}`)
  process.exit(1)
}

function apiKey() {
  const key = process.env.DEEPSEEK_API_KEY
  if (!key) fail('没有 DEEPSEEK_API_KEY；先 export DEEPSEEK_API_KEY=sk-...')
  return key
}

// 计费字符：汉字 2，其余 1
function billedChars(text) {
  let n = 0
  for (const ch of text) n += /[\u3400-\u9fff\uf900-\ufaff]/.test(ch) ? 2 : 1
  return n
}

function wavDuration(file) {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file,
  ]).toString().trim()
  return Number(out)
}

async function loadManifest() {
  try {
    return JSON.parse(await readFile(manifestPath, 'utf8'))
  } catch (e) {
    fail(`读不到 manifest ${manifestPath}: ${e.message}`)
  }
}

async function loadMeta() {
  try {
    return JSON.parse(await readFile(metaPath, 'utf8'))
  } catch {
    return {}
  }
}

async function saveMeta(meta) {
  await mkdir(segDir, { recursive: true })
  await writeFile(metaPath, `${JSON.stringify(meta, null, 2)}\n`)
}

const takePath = (id, take) => path.join(segDir, `${id}-t${take}.wav`)

async function exists(file) {
  try {
    await access(file)
    return true
  } catch {
    return false
  }
}

async function synthesize(text, voice, file) {
  const res = await fetch(TTS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text, voice_id: voice, format: 'wav' }),
  })
  if (!res.ok) fail(`TTS ${res.status}: ${(await res.text()).slice(0, 300)}`)
  const buf = Buffer.from(await res.arrayBuffer())
  await writeFile(file, buf)
  return buf.length
}

async function synthesizeSegment(manifest, meta, segment, take) {
  const file = takePath(segment.id, take)
  await mkdir(segDir, { recursive: true })
  const bytes = await synthesize(segment.text, manifest.voice ?? 'stella', file)
  const duration = wavDuration(file)
  const record = meta[segment.id] ?? { takes: [] }
  record.text = segment.text
  record.take = take
  record.takes = record.takes.filter((t) => t.take !== take)
  record.takes.push({ take, file: path.relative(root, file), duration, bytes })
  record.takes.sort((a, b) => a.take - b.take)
  record.billedChars = billedChars(segment.text)
  meta[segment.id] = record
  console.log(`  ${segment.id} take${take}  ${duration.toFixed(2)}s  ${billedChars(segment.text)} 计费字符`)
  return record
}

function selectedFile(meta, id) {
  const record = meta[id]
  if (!record) return null
  const take = record.takes.find((t) => t.take === record.take)
  return take ? path.resolve(root, take.file) : null
}

async function cmdSynth() {
  const manifest = await loadManifest()
  const meta = await loadMeta()
  const force = flags.get('force') === 'true'
  const missing = []
  for (const segment of manifest.segments) {
    const record = meta[segment.id]
    const stale = record?.text !== segment.text
    const hasFile = record ? await exists(selectedFile(meta, segment.id) ?? '') : false
    if (force || !record || !hasFile || stale) missing.push(segment)
  }
  if (!missing.length) {
    console.log('全部段已是最新（要强制重录加 --force）')
    return
  }
  console.log(`合成 ${missing.length} 段，音色 ${manifest.voice ?? 'stella'}`)
  for (const segment of missing) {
    const take = (meta[segment.id]?.takes.at(-1)?.take ?? 0) + 1
    await synthesizeSegment(manifest, meta, segment, take)
  }
  await saveMeta(meta)
}

async function cmdRedo() {
  const id = positionals[0] ?? fail('用法：redo <id>')
  const manifest = await loadManifest()
  const meta = await loadMeta()
  const segment = manifest.segments.find((s) => s.id === id)
  if (!segment) fail(`manifest 里没有 ${id}`)
  const take = (meta[id]?.takes.at(-1)?.take ?? 0) + 1
  console.log(`重录 ${id} → take${take}`)
  await synthesizeSegment(manifest, meta, segment, take)
  await saveMeta(meta)
}

async function cmdPick() {
  const [id, rawTake] = positionals
  if (!id || !rawTake) fail('用法：pick <id> <take>')
  const meta = await loadMeta()
  const record = meta[id]
  if (!record) fail(`没有 ${id} 的记录`)
  const take = Number(rawTake)
  if (!record.takes.some((t) => t.take === take)) fail(`${id} 没有 take${take}`)
  record.take = take
  await saveMeta(meta)
  console.log(`${id} 改用 take${take}`)
}

function normalize(text) {
  return text.replace(/[\s\p{P}\p{S}]/gu, '')
}

function editDistance(a, b) {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]
    prev[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j]
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1))
      diag = tmp
    }
  }
  return prev[b.length]
}

async function transcribe(file) {
  const buf = await readFile(file)
  const form = new FormData()
  form.append('file', new Blob([buf], { type: 'audio/wav' }), path.basename(file))
  const res = await fetch(ASR_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey()}` },
    body: form,
  })
  if (!res.ok) fail(`ASR ${res.status}: ${(await res.text()).slice(0, 300)}`)
  return res.json()
}

async function cmdCheck() {
  const manifest = await loadManifest()
  const meta = await loadMeta()
  const only = new Set(positionals)
  const rows = []
  for (const segment of manifest.segments) {
    if (only.size && !only.has(segment.id)) continue
    const file = selectedFile(meta, segment.id)
    if (!file || !(await exists(file))) {
      console.log(`  ${segment.id}  未合成`)
      continue
    }
    const { text: heard } = await transcribe(file)
    const want = normalize(segment.text)
    const got = normalize(heard)
    const ratio = 1 - editDistance(want, got) / Math.max(want.length, 1)
    rows.push({ id: segment.id, ratio, heard })
  }
  console.log('')
  for (const r of rows) {
    const flag = r.ratio >= 0.9 ? 'ok  ' : r.ratio >= 0.75 ? 'warn' : 'FAIL'
    console.log(`  ${flag} ${r.id}  ${(r.ratio * 100).toFixed(0)}%   ${r.heard}`)
  }
  const bad = rows.filter((r) => r.ratio < 0.9)
  if (bad.length) {
    console.log('\n低于 90% 的先听一遍再决定：同音字（会话/绘画、一镜/一静、十个字/10个字）会让 ASR 判错，')
    console.log('不是 TTS 的问题。确实念糊的再重录：')
    console.log(`  ${bad.map((r) => `node video/script/tts.mjs redo ${r.id}`).join('\n  ')}`)
  }
}

async function cmdAssemble() {
  const manifest = await loadManifest()
  const meta = await loadMeta()
  const gapMs = Number(flags.get('gap') ?? 200)
  const out = flags.has('out') ? path.resolve(flags.get('out')) : path.join(root, 'audio', 'vo.wav')
  const gapFile = path.join(segDir, `gap-${gapMs}.wav`)
  if (!(await exists(gapFile))) {
    execFileSync('ffmpeg', [
      '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono',
      '-t', String(gapMs / 1000), '-c:a', 'pcm_s16le', gapFile,
    ])
  }

  const entries = []
  const timeline = []
  let cursor = 0
  for (const segment of manifest.segments) {
    const file = selectedFile(meta, segment.id)
    if (!file || !(await exists(file))) fail(`${segment.id} 还没合成，先跑 synth`)
    const duration = wavDuration(file)
    entries.push(file)
    timeline.push([segment.id, cursor.toFixed(3), duration.toFixed(3), segment.text])
    cursor += duration
    if (gapMs > 0) {
      entries.push(gapFile)
      cursor += gapMs / 1000
    }
  }

  const listFile = path.join(segDir, 'concat.txt')
  await writeFile(listFile, entries.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n'))
  await mkdir(path.dirname(out), { recursive: true })
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', out])

  const tsv = path.join(path.dirname(out), 'timeline.tsv')
  await writeFile(tsv, `${timeline.map((r) => r.join('\t')).join('\n')}\n`)
  console.log(`拼接完成 ${path.relative(process.cwd(), out)}  总长 ${cursor.toFixed(2)}s`)
  console.log(`时间轴 ${path.relative(process.cwd(), tsv)}（id / 起点 / 时长 / 文本）`)
}

async function cmdList() {
  const manifest = await loadManifest()
  const meta = await loadMeta()
  console.log(`音色 ${manifest.voice ?? 'stella'}  段数 ${manifest.segments.length}`)
  for (const segment of manifest.segments) {
    const record = meta[segment.id]
    if (!record) {
      console.log(`  ${segment.id}  —             ${segment.text}`)
      continue
    }
    const take = record.takes.find((t) => t.take === record.take)
    const takes = record.takes.map((t) => `t${t.take}:${t.duration.toFixed(2)}s`).join(' ')
    console.log(`  ${segment.id}  take${record.take} ${take ? take.duration.toFixed(2) : '?'}s  [${takes}]  ${segment.text}`)
  }
}

const commands = {
  synth: cmdSynth,
  redo: cmdRedo,
  pick: cmdPick,
  check: cmdCheck,
  assemble: cmdAssemble,
  list: cmdList,
}

if (!commands[command]) {
  console.log('用法: node video/script/tts.mjs <synth|redo|pick|check|assemble|list>')
  process.exit(command ? 1 : 0)
}

await commands[command]()
