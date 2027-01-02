#!/usr/bin/env node
// 用 Chrome DevTools Protocol 直接抓图：精确像素、PNG 原图，不经过 MCP 的重编码。
//
// 用法（在仓库根目录）：
//   node video/script/capture.mjs video/shots/list.png
//   node video/script/capture.mjs video/shots/detail.png \
//     --eval="[...document.querySelectorAll('button.pp-project')].find(b=>b.innerText.includes('截图样本')).click()" \
//     --wait=1200
//   node video/script/capture.mjs video/shots/wall.png --scroll=600 --wait=400
//
// 默认 1920×1080 CSS、DPR 2 → 3840×2160 PNG，跟成片同比例，零裁切。
// 前提：Chrome 已按 chrome://inspect/#remote-debugging 打开远程调试（chrome-devtools-mcp 用的同一个端口）。

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const args = process.argv.slice(2)
const out = args[0]
if (!out) {
  console.error('用法: node video/script/capture.mjs <out.png> [--w=1920] [--h=1080] [--dpr=2] [--eval="js"] [--scroll=px] [--wait=ms] [--url=片段]')
  process.exit(1)
}
const flags = new Map()
for (const a of args.slice(1)) {
  if (!a.startsWith('--')) continue
  const body = a.slice(2)
  const eq = body.indexOf('=') // 只按第一个 = 切，值里可以有 =>
  flags.set(eq === -1 ? body : body.slice(0, eq), eq === -1 ? 'true' : body.slice(eq + 1))
}
const width = Number(flags.get('w') ?? 1920)
const height = Number(flags.get('h') ?? 1080)
const dpr = Number(flags.get('dpr') ?? 2)
const wait = Number(flags.get('wait') ?? 500)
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
  if (message.error) reject(new Error(`${message.error.message} (${JSON.stringify(message.error.data ?? '')})`))
  else resolve(message.result)
})

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true })
  socket.addEventListener('error', () => reject(new Error('连接 Chrome 调试端口失败；确认 chrome://inspect 里已开启远程调试')), { once: true })
})

const { targetInfos } = await send('Target.getTargets')

if (flags.has('list')) {
  for (const t of targetInfos.filter((t) => t.type === 'page' && t.url.includes(urlMatch))) {
    console.log(t.targetId, '|', t.title, '|', t.url)
  }
  socket.close()
  process.exit(0)
}

// 记住上次用过的标签页，避免在多个 3080 标签之间抓错
const stateFile = path.join(import.meta.dirname, '..', 'shots', '.target.json')
let page
if (flags.has('new')) {
  const created = await send('Target.createTarget', { url: flags.get('open') ?? 'http://127.0.0.1:3080/' })
  page = { targetId: created.targetId, title: '(新建)', url: '(新建)' }
} else {
  const forced = flags.get('target')
  if (forced) {
    page = targetInfos.find((t) => t.type === 'page' && t.targetId.startsWith(forced))
  } else {
    try {
      const saved = JSON.parse(await readFile(stateFile, 'utf8'))
      page = targetInfos.find((t) => t.type === 'page' && t.targetId === saved.targetId)
    } catch {}
  }
  if (!page) page = targetInfos.filter((t) => t.type === 'page' && t.url.includes(urlMatch)).at(-1)
}
if (!page) {
  console.error(`没有匹配 "${urlMatch}" 的标签页`)
  process.exit(1)
}
await mkdir(path.dirname(stateFile), { recursive: true })
await writeFile(stateFile, JSON.stringify({ targetId: page.targetId }) + '\n')
console.log(`目标标签页: ${page.title}`)
const { sessionId } = await send('Target.attachToTarget', { targetId: page.targetId, flatten: true })
await send('Page.enable', {}, sessionId)
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: false }, sessionId)
await sleep(300)

const evalScript = flags.get('eval')
if (evalScript) {
  const result = await send('Runtime.evaluate', { expression: evalScript, awaitPromise: true, returnByValue: true }, sessionId)
  if (result.exceptionDetails) {
    console.error('--eval 抛错:', result.exceptionDetails.text, result.exceptionDetails.exception?.description ?? '')
    process.exit(1)
  }
  if (flags.has('verbose')) console.log('--eval =>', JSON.stringify(result.result?.value))
}

const scroll = Number(flags.get('scroll') ?? 0)
if (scroll) {
  await send('Runtime.evaluate', { expression: `window.scrollBy(0, ${scroll})`, returnByValue: true }, sessionId)
}

await sleep(wait)
const { data } = await send('Page.captureScreenshot', { format: 'png', fromSurface: true }, sessionId)
const file = path.resolve(out)
await mkdir(path.dirname(file), { recursive: true })
await writeFile(file, Buffer.from(data, 'base64'))
console.log(`${path.relative(process.cwd(), file)}  ${width * dpr}×${height * dpr}`)
socket.close()
