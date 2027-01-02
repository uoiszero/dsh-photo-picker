import sharp from 'sharp'
import { FlashRaw } from 'flashraw'

const MIN_PREVIEW_EDGE = 1024
const DECODE_EDGE = 1200

/**
 * 按 EXIF 方向值旋转/翻转 sharp 管线。sharp 显式操作的固定顺序是
 * flip → flop → rotate（见 sharp pipeline.cc），所以镜像方向要在 rotate 之前
 * 用 flop() 表达；经与 sharp().rotate() 的 EXIF 自动定向逐一比对。
 */
export function applyOrientation(image, orientation) {
  switch (Number(orientation)) {
    case 2: return image.flop()
    case 3: return image.rotate(180)
    case 4: return image.flip()
    case 5: return image.rotate(270).flop()
    case 6: return image.rotate(90)
    case 7: return image.rotate(90).flop()
    case 8: return image.rotate(270)
    default: return image
  }
}

/** EXIF 方向 5–8 会让宽高互换。 */
export function orientedSize(width, height, orientation) {
  const rotated = Number(orientation) >= 5 && Number(orientation) <= 8
  return rotated ? { width: height, height: width } : { width, height }
}

async function resizeJpeg(image, edge) {
  return image
    .removeAlpha()
    .resize({ width: edge, height: edge, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 92 })
    .toBuffer()
}

/**
 * 把相机 RAW 解成一张不超过 edge 的 JPEG，同时返回**原图**（默认裁切后、按
 * 方向校正）的宽高。优先用相机内嵌 JPEG 预览（快、免传感器解码）；预览缺失
 * 或太小（长边 < min(1024, 原图长边)）时退回半尺寸 demosaic。
 *
 * 解码器通过 open 注入，单测无需真实 RAW 样片。
 */
export async function decodeRaw(input, {
  open = null,
  edge = DECODE_EDGE,
  minPreviewEdge = MIN_PREVIEW_EDGE,
} = {}) {
  let raw
  try {
    // 不能把 FlashRaw.open 裸传给局部变量再调用：静态方法内部依赖 this。
    raw = open === null ? await FlashRaw.open(input) : await open(input)
    const meta = raw?.metadata ?? {}
    const rawWidth = Number(meta.width ?? 0)
    const rawHeight = Number(meta.height ?? 0)
    if (!(rawWidth > 0) || !(rawHeight > 0)) {
      throw new Error('RAW metadata has no image size')
    }
    const size = orientedSize(rawWidth, rawHeight, meta.orientation ?? 1)

    let jpeg
    let source
    const preview = typeof raw.preview === 'function' ? await raw.preview() : null
    const previewEdge = Math.max(Number(preview?.width ?? 0), Number(preview?.height ?? 0))
    const fullEdge = Math.max(rawWidth, rawHeight)
    const usablePreview = preview !== undefined && preview !== null
      && preview.mimeType === 'image/jpeg'
      && previewEdge >= Math.min(minPreviewEdge, fullEdge)

    if (usablePreview) {
      const oriented = applyOrientation(sharp(Buffer.from(preview.data)), preview.orientation ?? 1)
      jpeg = await resizeJpeg(oriented, edge)
      source = 'preview'
    } else {
      const frame = await raw.decode({ output: 'rgba8', demosaic: 'half-size', previewFallback: true })
      if (frame === undefined || frame === null || !(frame.width > 0) || !(frame.height > 0)) {
        throw new Error('RAW decode returned no pixels')
      }
      const pixels = Buffer.from(frame.data.buffer, frame.data.byteOffset, frame.data.byteLength)
      const oriented = applyOrientation(
        sharp(pixels, { raw: { width: frame.width, height: frame.height, channels: 4 } }),
        frame.orientation ?? meta.orientation ?? 1,
      )
      jpeg = await resizeJpeg(oriented, edge)
      source = frame.source === 'preview' ? 'preview' : 'demosaic'
    }

    return {
      jpeg,
      width: size.width,
      height: size.height,
      orientation: Number(meta.orientation ?? 1),
      source,
    }
  } catch (error) {
    const wrapped = new Error(`RAW decode failed: ${String(error?.message ?? error)}`)
    wrapped.code = 'RAW_DECODE_FAILED'
    wrapped.cause = error
    throw wrapped
  } finally {
    try {
      raw?.close?.()
    } catch {
      // 关闭失败不覆盖原始解码结果/错误
    }
  }
}
