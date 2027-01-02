import sharp from 'sharp'
import { decodeToJpeg } from './images.js'
import { formatOf } from './source.js'

const MODEL_EDGE = 1300

function encode(image) {
  return image
    .rotate()
    .resize({ width: MODEL_EDGE, height: MODEL_EDGE, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 85 })
    .toBuffer()
}

/**
 * 把源文件/缓冲转成单张精评用的 1300px JPEG 附件数据。
 * JPEG/PNG/WebP 直接走 sharp；RAW 走 flashraw、HEIC 走平台回退，
 * 不能把 RAW 原文件直接喂给 sharp（会报 unsupported image format）。
 */
export async function renderPhotoForModel(input, { format } = {}) {
  const kind = format ?? (typeof input === 'string' ? formatOf(input) : undefined)
  let data
  if (kind === 'raw' || kind === 'heic') {
    const decoded = await decodeToJpeg(input, { format: kind, edge: MODEL_EDGE })
    data = await encode(sharp(decoded))
  } else {
    try {
      data = await encode(sharp(input))
    } catch {
      const decoded = await decodeToJpeg(input, { format: kind, edge: MODEL_EDGE })
      data = await encode(sharp(decoded))
    }
  }
  return { data, mediaType: 'image/jpeg' }
}
