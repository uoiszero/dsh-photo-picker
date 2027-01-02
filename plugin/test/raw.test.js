import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import sharp from 'sharp'
import { applyOrientation, decodeRaw, orientedSize } from '../src/host/raw.js'

async function jpeg(width, height, color = '#336699') {
  return sharp({ create: { width, height, channels: 3, background: color } }).jpeg().toBuffer()
}

function fakeOpen({ meta, preview = null, frame = null, onDecode = () => {}, onClose = () => {} }) {
  return async () => ({
    metadata: meta,
    preview: async () => preview,
    decode: async options => {
      onDecode(options)
      if (frame === null) throw new Error('sensor decode failed')
      return frame
    },
    close: onClose,
  })
}

test('applyOrientation matches sharp auto-orient for all eight EXIF values', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'pp-orient-'))
  const width = 4
  const height = 3
  const pixels = Buffer.alloc(width * height * 3)
  for (let i = 0; i < width * height; i++) {
    pixels[i * 3] = (i * 37) % 256
    pixels[i * 3 + 1] = (i * 91) % 256
    pixels[i * 3 + 2] = (i * 53) % 256
  }
  for (let orientation = 1; orientation <= 8; orientation++) {
    const file = path.join(dir, `o${orientation}.png`)
    await sharp(pixels, { raw: { width, height, channels: 3 } })
      .withMetadata({ orientation })
      .png()
      .toFile(file)
    const expected = await sharp(file).rotate().raw().toBuffer({ resolveWithObject: true })
    const actual = await applyOrientation(sharp(file), orientation).raw().toBuffer({ resolveWithObject: true })
    assert.equal(actual.info.width, expected.info.width, `width for orientation ${orientation}`)
    assert.equal(actual.info.height, expected.info.height, `height for orientation ${orientation}`)
    assert.deepEqual(actual.data, expected.data, `pixels for orientation ${orientation}`)
  }
  rmSync(dir, { recursive: true, force: true })
})

test('orientedSize swaps width and height for orientations 5-8 only', () => {
  for (const orientation of [1, 2, 3, 4]) {
    assert.deepEqual(orientedSize(6000, 4000, orientation), { width: 6000, height: 4000 })
  }
  for (const orientation of [5, 6, 7, 8]) {
    assert.deepEqual(orientedSize(6000, 4000, orientation), { width: 4000, height: 6000 })
  }
})

test('decodeRaw uses a usable embedded JPEG preview without demosaicing', async () => {
  const preview = {
    data: await jpeg(1600, 1000),
    width: 1600,
    height: 1000,
    mimeType: 'image/jpeg',
    orientation: 6,
  }
  let decoded = false
  let closed = false
  const result = await decodeRaw(Buffer.from('raw'), {
    edge: 800,
    open: fakeOpen({
      meta: { width: 6000, height: 4000, orientation: 6 },
      preview,
      onDecode: () => { decoded = true },
      onClose: () => { closed = true },
    }),
  })
  assert.equal(result.source, 'preview')
  assert.equal(result.width, 4000)
  assert.equal(result.height, 6000)
  assert.equal(result.orientation, 6)
  assert.equal(closed, true)
  assert.equal(decoded, false)
  const meta = await sharp(result.jpeg).metadata()
  assert.equal(meta.width, 500)
  assert.equal(meta.height, 800)
  assert.equal(meta.format, 'jpeg')
})

test('decodeRaw skips tiny previews and falls back to half-size demosaic', async () => {
  const pixels = Buffer.alloc(4 * 2 * 4, 200)
  const calls = []
  let closed = false
  const result = await decodeRaw('/photos/photo.ARW', {
    open: fakeOpen({
      meta: { width: 3000, height: 2000, orientation: 1 },
      preview: { data: await jpeg(320, 200), width: 320, height: 200, mimeType: 'image/jpeg', orientation: 1 },
      frame: { data: pixels, width: 4, height: 2, orientation: 6, source: 'sensor' },
      onDecode: options => calls.push(options),
      onClose: () => { closed = true },
    }),
  })
  assert.equal(result.source, 'demosaic')
  assert.equal(result.width, 3000)
  assert.equal(result.height, 2000)
  assert.equal(closed, true)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].output, 'rgba8')
  assert.equal(calls[0].demosaic, 'half-size')
  assert.equal(calls[0].previewFallback, true)
  const meta = await sharp(result.jpeg).metadata()
  assert.equal(meta.format, 'jpeg')
})

test('decodeRaw reports preview fallback as a preview source and closes on errors', async () => {
  const pixels = Buffer.alloc(2 * 2 * 4, 120)
  const fallback = await decodeRaw(Buffer.from('raw'), {
    open: fakeOpen({
      meta: { width: 2000, height: 1000, orientation: 1 },
      frame: { data: pixels, width: 2, height: 2, orientation: 1, source: 'preview' },
    }),
  })
  assert.equal(fallback.source, 'preview')

  let closed = false
  await assert.rejects(
    decodeRaw(Buffer.from('raw'), {
      open: fakeOpen({
        meta: { width: 2000, height: 1000, orientation: 1 },
        onClose: () => { closed = true },
      }),
    }),
    error => error.code === 'RAW_DECODE_FAILED' && /sensor decode failed/.test(error.message),
  )
  assert.equal(closed, true)

  await assert.rejects(
    decodeRaw(Buffer.from('raw'), {
      open: fakeOpen({ meta: { width: 0, height: 0, orientation: 1 } }),
    }),
    error => error.code === 'RAW_DECODE_FAILED',
  )
})

// fixture: ybouane/flashraw npm/tests/fixtures/nikon-he-synthetic.nef (MIT OR Apache-2.0)，9.6KB 合成 NEF。
test('decodeRaw decodes a real RAW file through flashraw (default binding)', async () => {
  const { fileURLToPath } = await import('node:url')
  const file = fileURLToPath(new URL('./fixtures/nikon-he-synthetic.nef', import.meta.url))
  const result = await decodeRaw(file, { edge: 800 })
  assert.equal(result.width, 64)
  assert.equal(result.height, 48)
  assert.ok(result.source === 'preview' || result.source === 'demosaic')
  const meta = await sharp(result.jpeg).metadata()
  assert.equal(meta.format, 'jpeg')
  assert.ok(meta.width <= 800 && meta.height <= 800)

  const { deriveImage } = await import('../src/host/images.js')
  const derived = await deriveImage(file)
  assert.equal(derived.width, 64)
  assert.equal(derived.height, 48)
  assert.ok(derived.thumb.length > 0)
  assert.match(derived.dhash, /^[0-9a-f]{16}$/)

  await assert.rejects(decodeRaw('/photos/does-not-exist.ARW'), error => error.code === 'RAW_DECODE_FAILED')
})
