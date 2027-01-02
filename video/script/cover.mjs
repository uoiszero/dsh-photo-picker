#!/usr/bin/env node
// 生成 B 站封面：16:9（个人首页）与 4:3（广场）
//   node video/script/cover.mjs
// 设计取向：亮底、暖底 + 薄荷绿、真实截图斜卡片，信息只留三件（名字/一句话/三个数字）。

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const outDir = path.join(root, 'out')
await mkdir(outDir, { recursive: true })

const FONT = 'Hiragino Sans GB, STHeiti, sans-serif'
const wallRaw = await readFile(path.join(root, 'shots', '01-wall.png'))
// 只取图墙那一片彩色缩略图，封面里更"像照片墙"而不是"一整页 UI"
const wall = await sharp(wallRaw).extract({ left: 900, top: 1090, width: 1740, height: 1060 }).png().toBuffer()
const icon = await readFile(path.join(root, '..', 'plugin', 'icon.svg'))

const b64 = (buf) => buf.toString('base64')

// 圆角卡片 + 柔和投影：先用 SVG 裁圆角，再在下面垫一层模糊阴影
async function card(imageBuf, w, h, radius, angle = 0) {
  const cover = await sharp(imageBuf).resize(w, h, { fit: 'cover', position: 'centre' }).toBuffer()
  const masked = await sharp(cover)
    .composite([{ input: Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${radius}" fill="#fff"/></svg>`), blend: 'dest-in' }])
    .png()
    .toBuffer()
  const rotated = angle
    ? await sharp(masked).rotate(angle, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
    : masked
  const meta = await sharp(rotated).metadata()
  const shadow = await sharp({
    create: { width: meta.width + 80, height: meta.height + 80, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: Buffer.from(`<svg width="${meta.width + 80}" height="${meta.height + 80}"><rect x="40" y="40" width="${meta.width}" height="${meta.height}" rx="${radius}" fill="#0E2A1C" fill-opacity="0.22"/></svg>`), left: 0, top: 0 }])
    .blur(18)
    .png()
    .toBuffer()
  return { image: rotated, shadow, w: meta.width, h: meta.height }
}

async function render({ w, h, file, layout }) {
  const bg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#FFFBF2"/><stop offset="0.55" stop-color="#F4FAF4"/><stop offset="1" stop-color="#E4F3E9"/>
      </linearGradient>
      <radialGradient id="glowA" cx="88%" cy="8%" r="55%">
        <stop offset="0" stop-color="#7EE2A8" stop-opacity="0.55"/><stop offset="1" stop-color="#7EE2A8" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="glowB" cx="6%" cy="96%" r="50%">
        <stop offset="0" stop-color="#FFC98B" stop-opacity="0.45"/><stop offset="1" stop-color="#FFC98B" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <rect width="${w}" height="${h}" fill="url(#glowA)"/>
    <rect width="${w}" height="${h}" fill="url(#glowB)"/>
  </svg>`

  const iconPng = await sharp(icon, { density: 1200 }).resize(layout.icon, layout.icon).png().toBuffer()
  const iconRound = await sharp(iconPng)
    .composite([{ input: Buffer.from(`<svg width="${layout.icon}" height="${layout.icon}"><rect width="${layout.icon}" height="${layout.icon}" rx="${layout.icon * 0.24}" fill="#fff"/></svg>`), blend: 'dest-in' }])
    .png()
    .toBuffer()

  const wallCard = await card(wall, layout.card.w, layout.card.h, 26, layout.card.angle)

  const pills = layout.pills
    .map((p, i) => {
      const x = layout.pillX
      const y = layout.pillY + i * (layout.pillH + 18)
      return `<g>
        <rect x="${x}" y="${y}" width="${layout.pillW}" height="${layout.pillH}" rx="${layout.pillH / 2}" fill="${p.tint}"/>
        <text x="${x + 34}" y="${y + layout.pillH / 2 + 15}" font-family="${FONT}" font-size="40" font-weight="700" fill="${p.color}">${p.value}</text>
        <text x="${x + 34 + layout.pillValueGap}" y="${y + layout.pillH / 2 + 13}" font-family="${FONT}" font-size="30" fill="#4C6357">${p.label}</text>
      </g>`
    })
    .join('')

  const text = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <text x="${layout.textX}" y="${layout.titleY}" font-family="${FONT}" font-size="${layout.titleSize}" font-weight="700" fill="#123024">照片工作台</text>
    <text x="${layout.textX + 4}" y="${layout.subY}" font-family="${FONT}" font-size="${layout.subSize}" fill="#3F6353">几千张照片，先让 AI 过一遍</text>
    ${pills}
  </svg>`

  const layers = [
    { input: wallCard.shadow, left: layout.card.x - 40, top: layout.card.y - 40 },
    { input: wallCard.image, left: layout.card.x, top: layout.card.y },
    { input: iconRound, left: layout.textX, top: layout.iconY },
    { input: Buffer.from(text), left: 0, top: 0 },
  ]

  await sharp(Buffer.from(bg)).composite(layers).png().toFile(path.join(outDir, file))
  await sharp(path.join(outDir, file)).resize(Math.round(w / 2)).jpeg({ quality: 92 }).toFile(path.join(outDir, file.replace(/\.png$/, '-half.jpg')))
  console.log(`  ${file}  ${w}×${h}`)
}

// 16:9 —— 个人首页：左文右图
await render({
  w: 1920,
  h: 1080,
  file: 'cover-16x9.png',
  layout: {
    icon: 128,
    iconY: 150,
    textX: 130,
    titleY: 400,
    titleSize: 108,
    subY: 476,
    subSize: 42,
    pillX: 130,
    pillY: 560,
    pillW: 430,
    pillH: 84,
    pillValueGap: 130,
    pills: [
      { value: '135', label: '张扫描', tint: '#DCF3E4', color: '#1F6B4A' },
      { value: '91', label: '张通过粗筛', tint: '#E6F0FB', color: '#2C5C93' },
      { value: '42', label: '张最终保留', tint: '#FDECDA', color: '#A25B18' },
    ],
    card: { x: 1010, y: 250, w: 800, h: 560, angle: -3 },
  },
})

// 4:3 —— 广场：图文上下分栏
await render({
  w: 1440,
  h: 1080,
  file: 'cover-4x3.png',
  layout: {
    icon: 112,
    iconY: 96,
    textX: 96,
    titleY: 300,
    titleSize: 96,
    subY: 372,
    subSize: 40,
    pillX: 96,
    pillY: 430,
    pillW: 380,
    pillH: 78,
    pillValueGap: 118,
    pills: [
      { value: '135', label: '张扫描', tint: '#DCF3E4', color: '#1F6B4A' },
      { value: '42', label: '张最终保留', tint: '#FDECDA', color: '#A25B18' },
    ],
    card: { x: 300, y: 640, w: 880, h: 400, angle: -2 },
  },
})
