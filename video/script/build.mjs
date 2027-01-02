#!/usr/bin/env node
// 粗剪：镜头表 → 推拉 + 淡切 + 字幕 + 配音 → video/out/cut-01.mp4
//
//   node video/script/build.mjs [--out=video/out/cut-01.mp4] [--crf=20] [--fade=0.12]
//
// 本机 ffmpeg 没有 drawtext/subtitles，字幕与片尾卡都用 sharp 预渲染成 PNG 再 overlay。
// 淡切用 per-clip fade（不改变总时长，配音不会错位）。

import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..') // video/
const args = process.argv.slice(2)
const flags = new Map()
for (const a of args) {
  if (!a.startsWith('--')) continue
  const body = a.slice(2)
  const i = body.indexOf('=')
  flags.set(i === -1 ? body : body.slice(0, i), i === -1 ? 'true' : body.slice(i + 1))
}

const W = 1920
const H = 1080
const FPS = 30
const CRF = flags.get('crf') ?? '20'
const FADE = Number(flags.get('fade') ?? 0.12)
const FADE_COLOR = '0xF7F6F3' // 与工作台浅色背景同色，淡切不刺眼
const out = path.resolve(flags.get('out') ?? path.join(root, 'out', 'cut-01.mp4'))
const workDir = path.join(root, 'out', '_work')
const shotsDir = path.join(root, 'shots')
await mkdir(workDir, { recursive: true })
await mkdir(path.dirname(out), { recursive: true })

// 每镜：files 里的多张图为同一段旁白内部的切换；sub:false 表示这一帧不叠字幕（片尾卡）
const SHOTS = [
  { id: 's01', clip: 'clip-scroll.mp4' }, // 真录屏：图墙向下滚动
  { id: 's02', files: ['02-summary.png'], z0: 1.0, z1: 1.1 },
  { id: 's03', files: ['03-history.png'], z0: 1.06, z1: 1.14, panY: -0.1 },
  { id: 's04', files: ['04-grid.png'], z0: 1.0, z1: 1.03 },
  { id: 's05', files: ['05-group.png'], z0: 1.0, z1: 1.05 },
  { id: 's06', files: ['06-single.png', '06-single-bottom.png'], z0: 1.0, z1: 1.06 },
  { id: 's07', files: ['01-wall-scroll.png'], z0: 1.08, z1: 1.02 },
  { id: 's08', files: ['08-export.png'], z0: 1.0, z1: 1.08, bright: 0.10 },
  { id: 's09', files: ['09-settings.png'], z0: 1.0, z1: 1.06, panX: 0.25, bright: 0.10 },
  { id: 's10', files: ['10-rail.png', { file: 'endcard.png', sub: false }], z0: 1.0, z1: 1.05 },
]

const subtitles = JSON.parse(await readFile(path.join(root, 'script', 'subtitles.json'), 'utf8'))

// 时间轴：段起点来自 timeline.tsv，镜与镜之间取整到帧，避免累积漂移
const tsv = (await readFile(path.join(root, 'audio', 'timeline.tsv'), 'utf8')).trim().split('\n')
const starts = tsv.map((line) => {
  const [id, start] = line.split('\t')
  return { id, start: Number(start) }
})
const audioSeconds = Number(
  execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0',
    path.join(root, 'audio', 'vo-draft.wav')]).toString().trim(),
)

const LEAD = Number(flags.get('lead') ?? 2.6) // 片头秒数，前面垫静音，不抢第一句旁白
const leadFrames = Math.round(LEAD * FPS)
const totalFrames = leadFrames + Math.round(audioSeconds * FPS)
const boundaries = []
for (const item of starts) {
  const target = leadFrames + Math.round(item.start * FPS)
  boundaries.push(Math.max(target, boundaries.at(-1) ?? 0))
}
boundaries.push(Math.max(totalFrames, (boundaries.at(-1) ?? 0) + 1))

const spans = SHOTS.map((shot, i) => ({ ...shot, from: boundaries[i], to: boundaries[i + 1] }))

function escapeXml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]))
}

async function renderSubtitle(text, file) {
  const fontSize = 52
  const padX = 56
  const padY = 26
  const width = Math.min(W - 120, Math.max(320, [...text].length * fontSize + padX * 2))
  const height = fontSize + padY * 2
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.42"/>
    </linearGradient></defs>
    <rect x="0" y="${H - 260}" width="${W}" height="260" fill="url(#g)"/>
    <rect x="${(W - width) / 2}" y="${H - 150}" width="${width}" height="${height}" rx="${height / 2}" fill="#000" fill-opacity="0.46"/>
    <text x="${W / 2}" y="${H - 150 + height / 2 + fontSize * 0.36}" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="${fontSize}" fill="#ffffff" text-anchor="middle">${escapeXml(text)}</text>
  </svg>`
  await sharp(Buffer.from(svg)).png().toFile(file)
}

// 片尾卡：图标 + 名称 + 版本 + 仓库地址，纯图形渲染（不依赖截图）
async function renderEndCard(file) {
  const icon = await readFile(path.join(root, '..', 'plugin', 'icon.svg'))
  const iconPng = await sharp(icon, { density: 900 }).resize(180, 180).png().toBuffer()
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="#F7F6F3"/>
    <text x="${W / 2}" y="${H / 2 + 26}" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="72" font-weight="600" fill="#1B1B1B" text-anchor="middle" opacity="0"> </text>
  </svg>`
  const base = await sharp(Buffer.from(svg)).png().toBuffer()
  const texts = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <text x="${W / 2}" y="${H / 2 + 46}" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="76" font-weight="700" fill="#16211C" text-anchor="middle">照片工作台</text>
    <text x="${W / 2}" y="${H / 2 + 108}" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="34" fill="#5A6660" text-anchor="middle">dsh-photo-picker 0.5.0 · 本机优先 · 源目录零写入</text>
    <text x="${W / 2}" y="${H / 2 + 262}" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="30" fill="#7A857F" text-anchor="middle">github.com/uoiszero/dsh-photo-picker</text>
    <text x="${W / 2}" y="${H / 2 + 318}" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="26" fill="#7A857F" text-anchor="middle">音乐：leberch《Minimal Piano》· 来自 Pixabay</text>
    <line x1="${W / 2 - 60}" y1="${H / 2 + 152}" x2="${W / 2 + 60}" y2="${H / 2 + 152}" stroke="#C9D2CC" stroke-width="2"/>
  </svg>`
  await sharp(base)
    .composite([
      { input: iconPng, left: Math.round((W - 180) / 2), top: Math.round(H / 2 - 300) },
      { input: Buffer.from(texts), left: 0, top: 0 },
    ])
    .png()
    .toFile(file)
}

await renderEndCard(path.join(shotsDir, 'endcard.png'))
await renderIntro(path.join(shotsDir, 'intro.png'))
await renderCover(path.join(path.dirname(out), 'cover.png'))

const clips = []
if (leadFrames > 0) {
  const introClip = path.join(workDir, '00-intro.mp4')
  const seconds = LEAD
  execFileSync('ffmpeg', [
    '-v', 'error', '-y',
    '-loop', '1', '-framerate', String(FPS), '-t', seconds.toFixed(3), '-i', path.join(shotsDir, 'intro.png'),
    '-filter_complex',
    `[0:v]scale=3840:2160,zoompan=z='1.0+0.02*on/${leadFrames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${W}x${H}:fps=${FPS},` +
      `fade=t=in:st=0:d=0.45:color=black,fade=t=out:st=${(seconds - 0.35).toFixed(2)}:d=0.35:color=black,format=yuv420p[v]`,
    '-map', '[v]', '-t', seconds.toFixed(3),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', CRF, '-pix_fmt', 'yuv420p', '-r', String(FPS),
    introClip,
  ])
  clips.unshift({ file: introClip })
  console.log(`  intro  ${seconds.toFixed(2)}s  片头`)
}

// 片头与封面：底图用真实图墙截图，压暗 + 模糊后叠标题，避免纯色幻灯片
async function shadedBackdrop(file, { blur, dim }) {
  const buf = await sharp(file)
    .resize(W, H, { fit: 'cover', position: 'centre' })
    .blur(blur)
    .modulate({ brightness: dim })
    .toBuffer()
  return buf
}

async function iconBuffer(size) {
  const icon = await readFile(path.join(root, '..', 'plugin', 'icon.svg'))
  return sharp(icon, { density: 1200 }).resize(size, size).png().toBuffer()
}

async function renderIntro(file) {
  const bg = await shadedBackdrop(path.join(shotsDir, '01-wall.png'), { blur: 18, dim: 0.42 })
  const icon = await iconBuffer(200)
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="v" cx="50%" cy="42%" r="70%">
      <stop offset="0" stop-color="#000" stop-opacity="0.10"/><stop offset="1" stop-color="#000" stop-opacity="0.52"/>
    </radialGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#v)"/>
    <text x="${W / 2}" y="646" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="104" font-weight="700" fill="#ffffff" text-anchor="middle">照片工作台</text>
    <text x="${W / 2}" y="720" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="44" fill="#ffffff" fill-opacity="0.86" text-anchor="middle">几千张照片，先让 AI 过一遍</text>
    <line x1="${W / 2 - 70}" y1="768" x2="${W / 2 + 70}" y2="768" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
    <text x="${W / 2}" y="822" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="30" fill="#ffffff" fill-opacity="0.66" text-anchor="middle">DeepSeek Harness 插件 · macOS / Windows · 本机优先</text>
  </svg>`
  await sharp(bg)
    .composite([{ input: icon, left: Math.round((W - 200) / 2), top: 300 }, { input: Buffer.from(svg), left: 0, top: 0 }])
    .png()
    .toFile(file)
}

async function renderCover(file) {
  const bg = await shadedBackdrop(path.join(shotsDir, '01-wall.png'), { blur: 6, dim: 0.46 })
  const icon = await iconBuffer(150)
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.30"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/>
      </linearGradient>
      <linearGradient id="h" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#000" stop-opacity="0.72"/><stop offset="0.62" stop-color="#000" stop-opacity="0.28"/>
        <stop offset="1" stop-color="#000" stop-opacity="0.05"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <rect width="${W}" height="${H}" fill="url(#h)"/>
    <text x="140" y="700" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="128" font-weight="700" fill="#ffffff">照片工作台</text>
    <text x="146" y="776" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="48" fill="#ffffff" fill-opacity="0.88">几千张照片，先让 AI 过一遍</text>
    <text x="146" y="900" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="34" fill="#ffffff" fill-opacity="0.70">扫描 135 张 · 网格粗筛 91 张 · 精评后保留 42 张</text>
    <text x="146" y="968" font-family="Hiragino Sans GB, STHeiti, sans-serif" font-size="28" fill="#ffffff" fill-opacity="0.55">DeepSeek Harness 插件 · 本机预处理 · 源目录零写入</text>
  </svg>`
  await sharp(bg)
    .composite([{ input: icon, left: 140, top: 420 }, { input: Buffer.from(svg), left: 0, top: 0 }])
    .png()
    .toFile(file)
  await sharp(file).resize(1280, 720).jpeg({ quality: 92 }).toFile(file.replace(/\.png$/, '-720.jpg'))
}

for (const [i, shot] of spans.entries()) {
  const frames = shot.to - shot.from
  const subFile = path.join(workDir, `${shot.id}-sub.png`)
  await renderSubtitle(subtitles[shot.id] ?? '', subFile)

  const parts = shot.clip !== undefined
    ? [{ clip: shot.clip, sub: true }]
    : (shot.files ?? []).map((f) => (typeof f === 'string' ? { file: f, sub: true } : { file: f.file, sub: f.sub !== false }))
  const per = Math.floor(frames / parts.length)
  let cursor = 0

  for (const [k, part] of parts.entries()) {
    const partFrames = k === parts.length - 1 ? frames - cursor : per
    cursor += partFrames
    const seconds = partFrames / FPS
    const panX = shot.panX ?? 0
    const panY = shot.panY ?? 0
    const zExpr = `${shot.z0}+${(shot.z1 - shot.z0).toFixed(3)}*on/${Math.max(partFrames, 1)}`
    const xExpr = `iw/2-(iw/zoom/2)+(${panX})*(iw/zoom)*min(on/${Math.max(partFrames, 1)},1)`
    const yExpr = `ih/2-(ih/zoom/2)+(${panY})*(ih/zoom)*min(on/${Math.max(partFrames, 1)},1)`
    const clip = path.join(workDir, `${String(i + 1).padStart(2, '0')}-${shot.id}-${k + 1}.mp4`)

    const isClip = part.clip !== undefined
    const fadeIn = `fade=t=in:st=0:d=${FADE}:color=${FADE_COLOR}`
    const fadeOut = seconds > FADE * 2 ? `,fade=t=out:st=${(seconds - FADE).toFixed(3)}:d=${FADE}:color=${FADE_COLOR}` : ''
    const video = isClip
      ? `[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=${FPS},` +
        (shot.bright ? `eq=brightness=${shot.bright},` : '') +
        `${fadeIn}${fadeOut},format=yuv420p[bg]`
      : `[0:v]scale=3840:2160:force_original_aspect_ratio=increase,crop=3840:2160,` +
        `zoompan=z='${zExpr}':x='${xExpr}':y='${yExpr}':d=1:s=${W}x${H}:fps=${FPS},` +
        (shot.bright ? `eq=brightness=${shot.bright},` : '') +
        `${fadeIn}${fadeOut},format=yuv420p[bg]`
    const graph = part.sub ? `${video};[bg][1:v]overlay=0:0:format=auto[v]` : `${video.replace('[bg]', '[v]')}`
    const source = isClip
      ? ['-stream_loop', '-1', '-i', path.join(shotsDir, part.clip)]
      : ['-loop', '1', '-framerate', String(FPS), '-t', seconds.toFixed(3), '-i', path.join(shotsDir, part.file)]
    const inputs = part.sub ? [...source, '-i', subFile] : source

    execFileSync('ffmpeg', [
      '-v', 'error', '-y', ...inputs,
      '-filter_complex', graph, '-map', '[v]', '-t', seconds.toFixed(3),
      '-c:v', 'libx264', '-preset', 'medium', '-crf', CRF, '-pix_fmt', 'yuv420p', '-r', String(FPS),
      clip,
    ])
    clips.push({ file: clip })
    console.log(`  ${shot.id}  ${seconds.toFixed(2)}s  ${part.clip ?? part.file}${part.sub ? '' : '  (无字幕)'}`)
  }
}

const listFile = path.join(workDir, 'concat.txt')
await writeFile(listFile, clips.map((c) => `file '${c.file}'`).join('\n'))
const silent = path.join(workDir, 'silent.mp4')
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', silent])

const audio48 = path.join(workDir, 'vo-48k.wav')
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(root, 'audio', 'vo-draft.wav'), '-ar', '48000', '-ac', '2', audio48])

const delayMs = Math.round((leadFrames / FPS) * 1000)
const totalSeconds = (totalFrames / FPS).toFixed(3)

// BGM：把任意音频丢进 video/audio/ 并命名 bgm.*，或者显式 --bgm=path
const BGM_NAMES = ['bgm.mp3', 'bgm.wav', 'bgm.m4a', 'bgm.ogg', 'bgm.aac', 'bgm.flac']
let bgmFile = flags.get('bgm')
if (bgmFile === undefined) {
  for (const name of BGM_NAMES) {
    try {
      await readFile(path.join(root, 'audio', name))
      bgmFile = path.join(root, 'audio', name)
      break
    } catch {}
  }
}
const BGM_GAIN = flags.get('bgm-gain') ?? '0.16'

if (bgmFile) {
  // 人声不动，BGM 降音量 + 循环到片长 + 尾部 1.2s 淡出
  const fadeOutStart = Math.max(0, Number(totalSeconds) - 1.2)
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', silent, '-i', audio48, '-i', bgmFile,
    '-filter_complex',
    `[1:a]adelay=${delayMs}|${delayMs},apad=whole_dur=${totalSeconds}[voice];` +
      `[2:a]volume=${BGM_GAIN},aloop=loop=-1:size=2000000000,atrim=0:${totalSeconds},` +
      `afade=t=in:st=0:d=0.8,` +
      `afade=t=out:st=${fadeOutStart.toFixed(2)}:d=1.2[bgm];` +
      `[voice][bgm]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[a]`,
    '-map', '0:v:0', '-map', '[a]', '-t', totalSeconds,
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out])
  console.log(`BGM ${path.basename(bgmFile)}  gain ${BGM_GAIN}`)
} else {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', silent, '-i', audio48,
    '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
    '-af', `adelay=${delayMs}|${delayMs},apad`, '-shortest', '-movflags', '+faststart', out])
}

const duration = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString().trim()
const size = execFileSync('ls', ['-lh', out]).toString().split(/\s+/)[4]
console.log(`\n成片 ${path.relative(process.cwd(), out)}  ${Number(duration).toFixed(2)}s  ${size}`)
console.log(`片段 ${clips.length}  总帧 ${totalFrames}  淡切 ${FADE}s`)
