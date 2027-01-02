#!/usr/bin/env node
// 抓「操作序列」的逐帧截图，用来合成动态片段（滚动、拖滑杆实时预览）。
//
//   node video/script/motion.mjs scroll  [--frames=30] [--step=55] [--wait=120]
//   node video/script/motion.mjs slider  [--wait=550]
//
// 输出 video/shots/motion-<scene>/frame-000.png …（3840×2160），再用 ffmpeg 以目标帧率编码。
// 逐帧截图比 screencast 稳：像素精确、没有丢帧压缩。

import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'

const scene = process.argv[2]
const flags = new Map()
for (const a of process.argv.slice(3)) {
  if (!a.startsWith('--')) continue
  const body = a.slice(2)
  const i = body.indexOf('=')
  flags.set(i === -1 ? body : body.slice(0, i), i === -1 ? 'true' : body.slice(i + 1))
}
if (!['scroll', 'slider'].includes(scene)) {
  console.error('用法: node video/script/motion.mjs <scroll|slider> [--frames=N] [--step=PX] [--wait=MS]')
  process.exit(1)
}

const root = path.resolve(import.meta.dirname, '..')
const outDir = path.join(root, 'shots', `motion-${scene}`)
const W = 1920
const H = 1080
const DPR = 2
const urlMatch = flags.get('url') ?? '127.0.0.1:3080'

const portFile = path.join(process.env.HOME, 'Library/Application Support/Google/Chrome/DevToolsActivePort')
const [port, wsPath] = (await readFile(portFile, 'utf8')).trim().split('\n')
const socket = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`)
let seq = 0
const pending = new Map()

function send(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const id = ++seq
    pending.set(id, { resolve, reject })
    socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }))
  })
}
socket.addEventListener('message', (event) => {
  const message = JSON.parse(event.data)
  if (!message.id || !pending.has(message.id)) return
  const { resolve, reject } = pending.get(message.id)
  pending.delete(message.id)
  if (message.error) reject(new Error(message.error.message))
  else resolve(message.result)
})
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true })
  socket.addEventListener('error', () => reject(new Error('连接 Chrome 调试端口失败')), { once: true })
})

const stateFile = path.join(root, 'shots', '.target.json')
const { targetId } = JSON.parse(await readFile(stateFile, 'utf8'))
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
await send('Page.enable', {}, sessionId)
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: DPR, mobile: false }, sessionId)
await sleep(400)

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, sessionId)
  if (result.exceptionDetails) throw new Error(`${result.exceptionDetails.text} ${result.exceptionDetails.exception?.description ?? ''}`)
  return result.result?.value
}

async function capture(file) {
  const { data } = await send('Page.captureScreenshot', { format: 'png', fromSurface: true }, sessionId)
  await writeFile(file, Buffer.from(data, 'base64'))
}

await rm(outDir, { recursive: true, force: true })
await mkdir(outDir, { recursive: true })

if (scene === 'scroll') {
  const frames = Number(flags.get('frames') ?? 30)
  const step = Number(flags.get('step') ?? 55)
  const wait = Number(flags.get('wait') ?? 120)
  await evaluate('window.scrollTo(0, 0)')
  await sleep(500)
  for (let i = 0; i < frames; i++) {
    await capture(path.join(outDir, `frame-${String(i).padStart(3, '0')}.png`))
    await evaluate(`window.scrollBy(0, ${step})`)
    await sleep(wait)
    if (i % 5 === 0) console.log(`  scroll frame ${i + 1}/${frames}`)
  }
  console.log(`已抓 ${frames} 帧滚动 → ${path.relative(process.cwd(), outDir)}`)
}

if (scene === 'slider') {
  const wait = Number(flags.get('wait') ?? 550)
  // 第一根滑杆是「曝光」(-2..2)，先扫负方向再回到正方向，画面亮度变化最直观
  const values = [-0.4, -0.8, -1.2, -1.6, -1.2, -0.8, -0.4, 0.0, 0.4, 0.8, 1.2, 1.6]
  await evaluate(`(() => {
    const r = document.querySelectorAll('input[type=range]')[0]
    window.__ppSetRange = (v) => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
      setter.call(r, String(v))
      r.dispatchEvent(new Event('input', { bubbles: true }))
    }
    return r.value
  })()`)
  for (const [i, v] of values.entries()) {
    await evaluate(`window.__ppSetRange(${v})`)
    await sleep(wait)
    await capture(path.join(outDir, `frame-${String(i).padStart(3, '0')}.png`))
    console.log(`  曝光 ${v >= 0 ? '+' : ''}${v}  → frame ${i + 1}/${values.length}`)
  }
  console.log(`已抓 ${values.length} 帧滑杆 → ${path.relative(process.cwd(), outDir)}`)
}

socket.close()
