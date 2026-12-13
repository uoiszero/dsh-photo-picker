import { build } from 'esbuild'
import { mkdir, writeFile } from 'node:fs/promises'

const result = await build({
  entryPoints: ['plugin/src/client/index.tsx'],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  // React 19 起类型里没有全局 JSX 命名空间，客户端统一用自动 JSX 运行时；
  // react/jsx-runtime 由 Web 模块表提供，必须保持 external。
  jsx: 'automatic',
  jsxImportSource: 'react',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  // tsconfig.json 只给 tsc --noEmit 用；让 esbuild 忽略它，否则改 strict/module
  // 之类的选项会悄悄改变 bundle 字节（例如多出 "use strict"），让 CI 的产物校验误报。
  tsconfigRaw: {},
  logLevel: 'warning',
})

const code = result.outputFiles[0].text
const wrapped = `window.__ModuleLoader__.load({
  id: 'dsh-photo-picker',
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
${code}
    return module.exports;
  },
});
`

await mkdir('plugin/dist', { recursive: true })
await writeFile('plugin/dist/client.js', wrapped)
console.log('built plugin/dist/client.js')
