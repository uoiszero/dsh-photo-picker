# Plan 16：适配 DSH 0.3.0-rc.1 并发布 0.8.1

状态：已实现，随 0.8.1 发布（2026-12-13）

## 背景

DSH 发布 [0.3.0-rc.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1)，其中与本插件相关的破坏性变化：

- Node.js 最低要求升到 `24.22.3`（24.x 线）或 `26.13.1`。
- Web/Desktop 客户端改用 React 19，`@types/react` 19 不再提供全局 `JSX` 命名空间，客户端插件需按 React 19 类型编译。
- `ctx.webServer.register` 的路由 `auth` 默认变为 `required`。
- Cordis 升到 4.0.0-rc.12 线（`Service`/`ctx.effect` 等本插件用到的面未变）；工具改为可组合注册表，但 `ctx.tools.register(tool)` 与 `defineTool` 定义形式保持可用。

插件 0.8.0 未声明 DSH 版本，升级后仍能加载；本次把兼容范围显式化，并按 React 19 迁移客户端构建链。

## 目标

- 在 DSH `0.3.0-rc.1` 上完整可用：工具、面板、照片墙/缩略图、HTTP 路由、模型路由。
- 声明 `engines.dsh` / `engines.node`，与 DSH 0.3.x 对齐；0.2.x 用户继续用 0.8.0。
- 版本升到 0.8.1 并发布（PR → tag → GitHub Release；npm 由维护者手动发布）。

## 变更清单

### 兼容性声明与工具链

- `plugin/package.json`：`version: 0.8.1`；新增
  `engines: { "dsh": "^0.3.0-rc.1", "node": "^24.22.3 || >=26.13.1" }`。
- 根 `package.json`：`version: 0.8.1`；`engines.node` 同上；devDependencies 对齐 DSH 0.3.0：
  `@deepseek-ai/dsh-tools` `0.3.0-rc.1`、新增 `@deepseek-ai/cordis` `^4.2.0`、`@types/react` `~19.3`。
- `.nvmrc` → `24.22.3`（CI 各 job 通过 `node-version-file` 自动跟随）。
- `npm install` 刷新 `package-lock.json`。

不加 `peerDependencies`：`engines.dsh` 存在时 DSH 只按它判定兼容；加 peer 会让 pnpm 在 profile 里再装一份 cordis/dsh-tools。devDependencies 只用于本地与 CI 用 0.3.0 的 API 验证。

### 客户端 React 19 迁移

- `tsconfig.json`：`jsx: "react-jsx"`，移除 `jsxFactory` / `jsxFragmentFactory`。
- `scripts/build-client.mjs`：`jsx: 'automatic'`、`jsxImportSource: 'react'`，`external` 增加 `react/jsx-runtime`；保留 `tsconfigRaw: {}` 隔离。
- `plugin/src/client/index.tsx`、`plugin/src/client/ui.tsx`：删除不再使用的 `h` / `Fragment` 常量（`React.Fragment` 显式用法保留）。
- 重新构建并提交 `plugin/dist/client.js`；产物新增 `require("react/jsx-runtime")`，该 specifier 由 Web 共享模块表提供。

### Host 侧

无行为改动；仅在 `service.js` 的路由注册处加注释，说明 0.3.0 起路由默认 `auth: 'required'`、面板靠同源登录 Cookie，禁止改成 `anonymous`。

### 文档

README、`plugin/README.md`、AGENTS.md（版本、Node/DSH 兼容、React 19 与路由鉴权两条已知坑），以及本文件。

## 验证

- `npm run verify`：test（162）、typecheck、check:release、check:hygiene、check:ui、build:client、fixtures、acceptance 1/2/4/5。
- 构建后 `git diff --exit-code -- plugin/dist/client.js` 无差异（与 CI 同款门禁）。
- 语义化范围断言：`semver.satisfies('0.3.0-rc.1', '^0.3.0-rc.1', { includePrerelease: true }) === true`。
- DSH 0.3.0-rc.1 内冒烟：重新组合插件后侧栏面板、项目列表、照片墙缩略图正常，浏览器无 console error；`/photo-picker/api/health` 同源 Cookie 返回 200；`photo_picker` 工具可用。
- 三类兼容判定实测：React 19 类型下 classic JSX 报 TS7026、`react-jsx` 通过；`react/jsx-runtime` 在 `packages/client/web/src/platform.ts` 的模块表中。

## 发布

1. PR 合并 `chore: release 0.8.1`。
2. 合并后的 `main` 打并推送 `v0.8.1`；`release.yml` 重跑门禁并生成带 bundle 的 GitHub Release。
3. npm 发布由维护者手动执行（`npm run publish:npm`，只从 `plugin/`）。
4. 市场条目仅版本变化、描述未改，不单独提 PR。

## 风险与偏差

- 本次不保留 DSH 0.2.x 兼容：`engines.dsh` 为 `^0.3.0-rc.1`，0.2.x 用户用 0.8.0。0.2.x 未被重新验证，故不声明。
- Windows 上的 0.3.0-rc.1 真机冒烟未做（CI `windows` job 覆盖测试/类型检查/构建回归）；README 已如实标注。
- 功能、工具参数、项目数据库 schema、HTTP 接口均未改动。
