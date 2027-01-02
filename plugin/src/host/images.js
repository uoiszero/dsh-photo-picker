import { access, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { platform } from './platform.js'
import { decodeRaw } from './raw.js'
import { formatOf } from './source.js'

const THUMB_EDGE = 384
const METRIC_EDGE = 800
const DECODE_EDGE = 1200
const PREVIEW_EDGE = 1600

function sourceFormat(input, format) {
  if (format !== undefined) return format
  return typeof input === 'string' ? formatOf(input) : undefined
}

function orientedDimensions(width, height, orientation) {
  const rotated = Number(orientation) >= 5 && Number(orientation) <= 8
  return rotated ? { width: height, height: width } : { width, height }
}

function encodeJpeg(image, edge) {
  return image
    .rotate()
    .resize({ width: edge, height: edge, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 92 })
    .toBuffer()
}


/**
 * RAW 先走进程内 flashraw；个别很新的机型/损坏文件解不了时，再按
 * 旧路径（macOS sips / Windows WIC）试一次，失败消息里保留两段原因。
 */
async function decodeRawOrPlatform(input, edge) {
  try {
    return await decodeRaw(input, { edge })
  } catch (error) {
    let converted
    try {
      converted = await platform.decodeToJpeg(input)
      const jpeg = await encodeJpeg(sharp(converted.path), edge)
      let width = 0
      let height = 0
      try {
        const probed = await platform.imageSize(input)
        width = probed.width
        height = probed.height
      } catch {
        // 平台读不到尺寸时退回解码后的像素尺寸。
      }
      if (!(width > 0) || !(height > 0)) {
        const meta = await sharp(jpeg).metadata()
        width = meta.width ?? 0
        height = meta.height ?? 0
      }
      return { jpeg, width, height, source: 'platform' }
    } catch (fallbackError) {
      const wrapped = new Error(`${error.message}; platform fallback failed: ${String(fallbackError?.message ?? fallbackError)}`)
      wrapped.code = 'RAW_DECODE_FAILED'
      throw wrapped
    } finally {
      await converted?.cleanup?.()
    }
  }
}

/**
 * 解码到长边 edge（默认 1200）的 JPEG 缓冲。JPEG/PNG/WebP 用 sharp；RAW 走进程内
 * flashraw 适配器；HEIC 等 sharp 读不了的格式交给平台层（sips / WIC）。
 */
export async function decodeToJpeg(input, { format, edge = DECODE_EDGE } = {}) {
  const kind = sourceFormat(input, format)
  if (kind === 'raw') {
    const decoded = await decodeRawOrPlatform(input, edge)
    return decoded.jpeg
  }
  try {
    return await encodeJpeg(sharp(input), edge)
  } catch (error) {
    const converted = await platform.decodeToJpeg(input)
    try {
      return await encodeJpeg(sharp(converted.path), edge)
    } finally {
      await converted.cleanup()
    }
  }
}

/** 64 位 dHash，十六进制字符串。 */
export function dhashFromGray(gray, width, height) {
  let bits = 0n
  let index = 0
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width - 1; x++) {
      const left = gray[y * width + x]
      const right = gray[y * width + x + 1]
      if (left > right) bits |= 1n << BigInt(index)
      index += 1
    }
  }
  return bits.toString(16).padStart(16, '0')
}

/** 两个十六进制 dHash 的汉明距离。 */
export function hammingHex(a, b) {
  let x = BigInt(`0x${a}`) ^ BigInt(`0x${b}`)
  let count = 0
  while (x > 0n) {
    count += Number(x & 1n)
    x >>= 1n
  }
  return count
}

function laplacianVariance(gray, width, height) {
  if (width < 3 || height < 3) return 0
  let sum = 0
  let sumSq = 0
  let n = 0
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const center = gray[y * width + x]
      const value = 4 * center
        - gray[(y - 1) * width + x] - gray[(y + 1) * width + x]
        - gray[y * width + x - 1] - gray[y * width + x + 1]
      sum += value
      sumSq += value * value
      n += 1
    }
  }
  if (n === 0) return 0
  const mean = sum / n
  return sumSq / n - mean * mean
}

/** 800px 以内的 RGB 缓冲 → 灰度；与 sharp 的灰度一样按 BT.601 亮度。 */
function grayFromRgb(rgb, width, height) {
  const out = Buffer.allocUnsafe(width * height)
  for (let i = 0, j = 0; j < out.length; i += 3, j += 1) {
    out[j] = (rgb[i] * 77 + rgb[i + 1] * 150 + rgb[i + 2] * 29) >> 8
  }
  return out
}

/**
 * 解出长边 ≤800 的 sRGB 缓冲，并给出原图（含 EXIF 旋转）尺寸。
 * 每张源图只在这里解码一次；JPEG 路径直接产出 800px 像素，
 * 不再先转 1200px JPEG 再反复解码。
 */
async function decodeForMetrics(input, kind) {
  if (kind === 'raw') {
    const raw = await decodeRawOrPlatform(input, METRIC_EDGE)
    const { data, info } = await sharp(raw.jpeg)
      .toColourspace('srgb')
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true })
    return {
      pixels: { data, width: info.width, height: info.height },
      width: raw.width,
      height: raw.height,
      source: raw.source,
    }
  }

  let meta = null
  try {
    meta = await sharp(input).metadata()
  } catch {
    // HEIC/RAW 可能不在 sharp 的 loader 里，下面是平台回退。
  }

  const decode = async source => {
    const { data, info } = await sharp(source)
      .rotate()
      .resize({ width: METRIC_EDGE, height: METRIC_EDGE, fit: 'inside', withoutEnlargement: true })
      .toColourspace('srgb')
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true })
    return { data, width: info.width, height: info.height }
  }

  let pixels
  let source
  try {
    pixels = await decode(input)
    source = 'sharp'
  } catch {
    const converted = await platform.decodeToJpeg(input)
    try {
      pixels = await decode(converted.path)
      source = 'platform'
    } finally {
      await converted.cleanup()
    }
  }

  let width = meta?.width !== undefined && meta?.height !== undefined
    ? orientedDimensions(meta.width, meta.height, meta.orientation)
    : null
  if (width === null) {
    try {
      const probed = await platform.imageSize(input)
      if (probed.width > 0 && probed.height > 0) width = probed
    } catch {
      // 平台探测不可用时退回解码后的像素尺寸（≤800px，仅兜底）。
    }
  }
  return {
    pixels,
    width: width?.width ?? pixels.width,
    height: width?.height ?? pixels.height,
    source,
  }
}

/**
 * 从一张原图派生缩略图、原图尺寸、模糊分数、曝光裁剪比例与 dHash。
 * 同一份 800px 缓冲同时服务指标、dHash 与 384px 缩略图，源图只解码一次。
 */
export async function deriveImage(input, { format } = {}) {
  const kind = sourceFormat(input, format)
  const { pixels, width, height, source } = await decodeForMetrics(input, kind)
  const { data: rgb, width: mw, height: mh } = pixels

  const gray = grayFromRgb(rgb, mw, mh)
  let low = 0
  let high = 0
  for (let i = 0; i < gray.length; i++) {
    if (gray[i] <= 5) low += 1
    else if (gray[i] >= 250) high += 1
  }

  const rawInput = { raw: { width: mw, height: mh, channels: 3 } }
  const dhashGray = await sharp(rgb, rawInput)
    .resize(9, 8, { fit: 'fill' })
    .grayscale()
    .raw()
    .toBuffer()
  const thumb = await sharp(rgb, rawInput)
    .resize({ width: THUMB_EDGE, height: THUMB_EDGE, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 75 })
    .toBuffer()

  return {
    thumb,
    width,
    height,
    blurScore: laplacianVariance(gray, mw, mh),
    clipLow: low / gray.length,
    clipHigh: high / gray.length,
    dhash: dhashFromGray(dhashGray, 9, 8),
    source,
  }
}

/** 单图/组对比用的 1600px 预览；已有缓存直接命中。 */
export async function renderPreview(filePath, cachePath) {
  try {
    await access(cachePath)
    return { path: cachePath, cached: true }
  } catch {
    // 未命中
  }
  await mkdir(path.dirname(cachePath), { recursive: true })

  const kind = formatOf(filePath)
  let buffer
  if (kind === 'raw') {
    buffer = (await decodeRawOrPlatform(filePath, PREVIEW_EDGE)).jpeg
  } else {
    const encode = image => image
      .rotate()
      .resize({ width: PREVIEW_EDGE, height: PREVIEW_EDGE, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 85 })
      .toBuffer()
    try {
      buffer = await encode(sharp(filePath))
    } catch {
      const converted = await platform.decodeToJpeg(filePath)
      try {
        buffer = await encode(sharp(converted.path))
      } finally {
        await converted.cleanup()
      }
    }
  }
  await writeFile(cachePath, buffer)
  return { path: cachePath, cached: false }
}
