# AGENTS.md

给在这个仓库里工作的 AI agent 的说明。**先读 README.md 和 docs/ 下的 spec/计划**，再动代码。

## 项目是什么

`photo-picker` 是一个 DSH（DeepSeek Harness）插件 bundle：Host 侧（ESM JavaScript，Cordis 服务）负责照片扫描、本地预处理、AI 分层筛选、复核数据、校准与导出；Client 侧（React + TSX，esbuild 打包）是左侧栏「照片工作台」页面。所有状态在一个项目 SQLite 里，agent 工具 `photo_picker` / `photo_picker_export` 与面板共享同一个服务。

- 版本：`0.8.3`（npm 由维护者手动发布）
- 许可证：MIT
- 平台：macOS 与 Windows（Windows 11 ARM64 已真机跑通完整流程；x64 由 `windows-latest` CI 覆盖）；端到端已验证 DSH `0.3.0-rc.1`（macOS），0.3.0-rc.1 的 Windows 真机冒烟待补；`engines.dsh` 声明为 `>=0.3.0-rc.1 <0.5.0-0`（DSH 0.2.x 用 0.8.0；0.4.0-rc.1 已验证 Host/Client 激活和工具目录，端到端工作台冒烟待补）；Node `^24.22.3 || >=26.13.1`（`node:sqlite`）
- 文档：`docs/superpowers/specs/`（设计）、`docs/superpowers/plans/`（执行计划与状态）

## 快速命令

```bash
npm install              # 依赖（sharp/flashraw/exifr/nanoid/esbuild；类型检查用 tsc）
npm test                 # 全部 node:test（177 个）
npm run typecheck        # tsc --noEmit（TSX 只转译、esbuild 不做类型检查）
npm run build:client     # plugin/src/client -> plugin/dist/client.js
npm run fixtures         # /tmp/pp-fixtures（120 张测试图）
npm run acceptance:1     # 本机扫描/预处理
npm run acceptance:2     # AI 流水线端到端（mock LLM，零费用）
npm run acceptance:4     # 复核/改判/导出/源零写入
npm run acceptance:5     # 修图配方渲染 + 编辑副本导出（mock LLM）
npm run check:release    # 版本号三处一致（打 tag 时还要与 tag 一致）
npm run check:hygiene    # 个人路径/密钥/数据库/本地 file: 依赖
npm run check:ui         # 禁止内联按钮样式与散落状态色
npm run verify           # 以上全串一遍，与 CI 同一套门禁
```

改客户端后必须 `npm run build:client` 并提交 `plugin/dist/client.js`；Host 侧普通 JS 不需要编译。CI 会重新构建并断言产物与源码同步（`git diff --exit-code -- plugin/dist/client.js`）。

## DSH 环境注意事项

- 必须在**创造者模式**会话里安装/验证插件（需要 `plugin_manager`、`cordis_inspect_*`、Chrome DevTools MCP）。
- 安装只走 `plugin_manager action=install_bundle target=<abs>/plugin`，**不要手写 profile 的 `package.json` / `cordis.patch.yml`，不要直接改 `$DSH_HOME`**。
- 本 profile 的 HMR `root: []`（不监听模块源码）：
  - 改 Host 代码后需要 `plugin_manager set_plugin` 对 `include:photo-picker` 做一次 **disable → enable**，或重启 DSH；
  - 改 Client 代码后重新 build，刷新页面即可；Client 模块图在 Host 启动时缓存 `dsh.client`，**首次新增 client 半必须重启**。
  - 本会话里已验证可用的热重载方式就是 disable/enable 插件。
- 本地 HTTP 只绑定 loopback；不要新增对外监听或鉴权绕过。

## 真实模型调用会花钱

- 所有测试、`acceptance:1/2/4/5` 都使用 mock/fixture，**不会**调用真实模型。
- 不要擅自对真实照片跑 AI 阶段；需要真实调用（验证提示词、模型行为、费用）时先让用户确认，并优先用小样本（16 张约 ¥0.05）。
- 一次性工具类调用必须传 `reasoningEffort: 'off'`（否则思维链会吃掉 `maxTokens`，返回空文本）；评分提示词要给显式 JSON 结构，解析器兼容中英文键名。

## 工程约定

- **Host**：`plugin/src/host/*.js`，ESM，无 TypeScript；SQLite schema 集中在 `db.js`，新增表/列用 `CREATE TABLE IF NOT EXISTS` / `ALTER TABLE` 并保持向后兼容（项目库在用户目录，不能重建）。
- **Client**：`plugin/src/client/index.tsx` + `locales.js` + `theme.js`（一次性注入的 `.pp-` 样式）；Theme 用 `--dsw-alias-*` token，不要硬编码浅色/深色。
- **测试**：`plugin/test/*.test.js`，用 `node:test` + `node:assert/strict`；纯函数优先单测，流水线用 fake LLM（参考 `pipeline.test.js` / `acceptance-phase2.mjs`）。
- **不要引入网络依赖到测试**；新功能要有对应测试或验收脚本。
- 提交信息沿用 `feat:` / `fix:` / `docs:` / `test:` / `chore:`。
- 不要把个人照片、真实路径清单、API Key 或数据库提交进仓库。

## 数据与状态

- 项目工作区：`~/Pictures/PhotoPicker/<项目>/`（`db.sqlite`、`thumbs/`、`previews/`、`grids/`、`logs/`）。源目录只读。
- 照片状态：`ok`、`unreadable`、`filtered_dup/blur/exposure/small`、`grid_selected`、`grid_rejected`、`grid_error`、`scored`、`score_failed`。
- **判定优先级**：`decisions(source='human')` > `decisions(source='ai')` > `assessments(score/verdict)` > `'maybe'`。任何 AI 写入都不得覆盖 human。
- **人工修图**：`photo_recipe_overrides` 优先于 AI `assessments.recipe_json`；单图可微调全局参数，裁剪可自由拖动或使用比例预设。
- **逐张场景**：项目不再用题材先验；单张精评调用同时输出 `scenes` / `primary_scene`（人像/风光/建筑/街拍/活动/花植物/动物/雕塑展品/其他），存 `assessments.scenes_json` / `primary_scene`。人工修正存 `photo_scene_overrides`，优先于 AI。`projects.theme` 仅保留旧库兼容，不参与提示词。
- **删除项目**：只删工作区/数据库/缩略图，源照片目录只读；运行中的项目必须先暂停/取消。
- 阶段：`scan → preprocess → grid → rank → score`；`orchestrator.js` 负责自动串联，`stage_pause=1` 时每阶段结束停止；预算暂停 / 取消（abort）也会停。
- **启动阶段前必须重读 `projects` 行**（`service.freshProject`），不能用 `ProjectStore` 打开时的快照，否则设置（阈值/预算/stagePause/model）不会生效。
- 幂等：扫描 upsert；AI 结果按 `(target_kind,target_id,stage,model_id,prompt_version)` 去重；重跑只补缺。

## 本地化（i18n）

- 界面语言**跟随浏览器**（`navigator.languages` 首个 zh/en，否则 en），主屏右上角「中 / EN」按钮可覆盖，存 `localStorage['photoPicker.lang']`；项目设置抽屉不放语言项。
- 所有可见文案走 `plugin/src/client/locales.js` 的 `t()`；**枚举也必须本地化**（`done`→已完成、`filtered_blur`→模糊、`keep/maybe/reject`→保留/待定/弃用），不要直接渲染内部枚举。
- 新增键必须同时加到 zh/en；`plugin/test/i18n.test.js` 会检查源码里每个 `t('key')` 与枚举键是否齐全。
- 面向模型/开发者的内容（工具描述、错误码、日志、manifest 字段）保持英文/原样，不参与界面本地化。

## 已知坑（都踩过）

- **React 19 / JSX**：DSH 0.3.0 起客户端运行时是 React 19，`@types/react` 19 不再有全局 `JSX` 命名空间。客户端必须用**自动 JSX 运行时**——`tsconfig.json` 的 `jsx: "react-jsx"` 与 `scripts/build-client.mjs` 的 `jsx: 'automatic'` 必须同时保持，产物会 `require("react/jsx-runtime")`（由 Web 模块表提供，必须留在 esbuild `external`）；不要改回 `jsxFactory: 'h'`，否则 `npm run typecheck` 报 TS7026。
- **Host HTTP 路由鉴权**：DSH 0.3.0 起 `ctx.webServer.register` 的 `auth` 默认是 `required`。面板与 `/photo-picker/api/*` 同源，浏览器自带登录 Cookie 即可访问；不要声明 `auth: 'anonymous'`（等于鉴权绕过），也不要新增对外监听。
- `sharp` 预编译版**不能读 HEIC/RAW**：HEIC 走平台回退（macOS `sips` / Windows WIC）；RAW 先走进程内 `flashraw`（`raw.js`：优先内嵌 JPEG 预览，缺失/过小则半尺寸 demosaic，失败再回退平台）。不要再把 RAW 只交给 `sips`/WIC，那是 ARW/ORF 处理不了的根因。`sharp` 原生 `text` 输入不可用，网格编号用 **SVG overlay**。
- RAW 原图尺寸取 `flashraw` 的 `metadata.width/height`（不是内嵌预览尺寸），方向 5–8 交换宽高；`raw.js` 的 `applyOrientation` 已与 sharp 的 EXIF 自动定向逐一比对（`raw.test.js` 覆盖 8 个方向），改方向逻辑必须保留这个测试。
- `preprocess.js` 用有界并发池，结果**按 `rel_path` 顺序**落库以保证去重确定性；修复停/续跑时 `service.js` 必须把 `controller.signal` 传进 `preprocessProject`。待处理集合包含 `state='unreadable' AND dhash IS NULL`（重跑会重试失败项）；中止时未处理行保持 `ok/unreadable + dhash NULL`。
- 扫描 EXIF 只读文件头 1MiB（`scan.js` 的 `readHead`），解析不到再整文件回退；别再改回每张整文件 `exifr.parse(path)`。
- `exifr` 在 Node ESM 下只有 default 导出：用 `import exifr from 'exifr'`，不要 `import * as exifr`。
- `deriveImage` 必须用**原图尺寸**（含 EXIF 旋转），不能用缩放后的缓冲尺寸，否则全部被判 `filtered_small`。
- AI 精评/单张精评的图片附件必须走 `model-image.js` 的 `renderPhotoForModel`（内部对 RAW/HEIC 走 `decodeToJpeg`），不能直接 `sharp(源文件)`；否则 RAW/HEIC 会在精评阶段报 `SCORE_FAILED: Input file contains unsupported image format`（网格/排序走缩略图不受影响）。
- 缩略图 URL 带 `?v=<project.updatedAt>`，阶段完成后强制重取；没有缩略图的照片（重复/未处理）要显示占位而不是坏图。
- 导出必须排除 `grid_rejected`/`filtered_*`；dry-run 与执行使用同一套判定 SQL。
- 网格打包是**分组感知**的，实际格数可能大于 `ceil(候选/16)`，测试不要假设等于该值。
- 组对比每页 6 张；`groupDetail` 的成员按分数降序，名次从 1 开始。
- 网络源（Plan 3）暂停：SMB 代码/API 保留，但 UI 入口隐藏；macOS 网络卷权限会让 DSH 列目录 EPERM。恢复前不要把它当可用功能。NFS 自动连接也未实现。
- 修图配方的所有被裁边都 <18% 的微裁在 `recipe.js` 里默认按未裁切处理（模型容易给 8–12% 的“安全边距”）；**人工裁剪使用 `allowMicroCrop: true`，必须保留**。裁剪坐标按**旋转并自动去掉黑角后的画布**归一化：`edit.js` 先 `autoOrient`/`rotate`，再按原始尺寸计算最大内接矩形居中裁剪，最后才 `cropPixels`；不要把原图坐标直接喂给 `sharp.extract`。
- 编辑预览 URL 带 `editSignature`（配方 + 引擎签名）；改了裁切/渲染策略后必须让签名变化，否则浏览器会继续显示旧图。
- `edit:'recipe'` 导出强制 `copy`，绝不硬链接编辑后的新文件；HEIC/RAW 走 `decodeToJpeg`（RAW 经 `raw.js`，HEIC 经平台回退），v1 编辑副本最长边 1200px，不保留原始分辨率。
- 平台相关副作用必须走 `src/host/platform.js`（`sips`/`osascript`/`open`、WIC、`explorer`），不要散落在业务代码；测试用 `createPlatform({ platform, run, spawnProcess })` 注入假实现。
- Windows 路径比较用 `isSameOrInside`（盘符/UNC/大小写），相对路径入库用 `toPortablePath`，拼回绝对路径用 `fromPortablePath`；不要用字符串前缀比较。
- Windows 原生目录选择：UTM + Win11 ARM 上 `FolderBrowserDialog` 仍可能出现在 DSH 下层；`platform.js` 已用 TopMost owner + 单飞，仍以 `Alt+Tab` / 最小化 DSH 为兜底。不要为这个问题再叠加新的选择器实现。
- Windows 原生验收已通过：扫描、预处理、AI 粗筛/精评、复核、导出；HEIC 仍依赖系统 HEIF/HEVC 扩展，ARW/ORF 等 RAW 由进程内 `flashraw` 解码（不再依赖 Raw Image Extension），0.8.3 的 RAW 路径仍需 Windows 真机复核。
- **曲线**：控制点数学集中在 `plugin/src/shared/curves.js`，Host 用 256 级 LUT，Client 用 SVG；不要在两个端各写一套插值。`recipeSignature` 必须包含非恒等 curves，否则编辑预览会命中旧缓存。曲线在 `edit.js` 里于曝光/对比/饱和度之后、锐化之前应用；有曲线且 `maxWidth` 时先缩放再 LUT，避免预览对整张大图做逐像素处理。
- **风格模板**：全局文件 `$DSH_HOME/storages/photo-picker/style-presets.json`；只存曲线/饱和度/分析元数据，不存样片路径或原图。AI 提取把 1–5 张样片拼成一张 contact sheet，一次调用；失败或无图片模型必须回退本地 CDF，不能让模板提取整体失败。应用模板不调用模型。
- **EXIF 方向**：数据库里的 `photos.orientation` 可能是数字 `1–8`，也可能是 exifr 文案（如 `Rotate 270 CW`）；判断画面是否旋转必须用 `frameAspectOf()`/`isRotatedOrientation()`，不要直接做 `orientation >= 5`。裁剪比例和 cropFrame 要以旋转后的预览尺寸为准。
- **精评字段**：`assessments` 新增 `subject`/`caption`；旧库通过 `ensureAssessmentTextColumns` 迁移。提示词版本已升到 `v8`，旧 v7 assessment 保留，重新评分才会写入新字段；caption 是事实性描述，不得推断人物身份/地点/事件。
- **单图精评**：`POST /projects/:id/photos/:pid/score` 调用 `runScoreStage` 的定向模式（`targetPhotoIds` + `force`）；定向查询绕过批量评分的 AI reject 和已有 assessment 过滤，但仍排除 `filtered_*`/`unreadable`。评分只更新 AI decision，人工 decision 永远优先；每次点击都会新增 assessment 和 score stage run。
- **复核范围**：默认 `scope=review` 排除 `grid_rejected` 和技术过滤照片；项目/跨项目查看「弃用」时必须传 `includeAiRejected=1`，把有 AI reject 的 `grid_rejected` 纳入，但仍排除技术过滤。不要直接把 `grid_rejected` 加进默认 `REVIEW_STATES`。
- **复核长列表分页**：项目照片墙不能只依赖 `IntersectionObserver`；`ReviewSection` 同时有「滚动距离兜底 + 可点击的加载更多按钮」，并用 `loadingMoreRef` 防重复请求。弃用列表可能有数百张 `grid_rejected`，必须保留这些兜底。
- `check:hygiene` 会扫 `/Users/<name>/` 和 `C:\Users\<name>\`：测试 fixture 用 `/photos/...`、`C:\photos\...` 这类中性路径。
- esbuild 会自动读根 `tsconfig.json`：`scripts/build-client.mjs` 已传 `tsconfigRaw: {}` 隔离。否则调整 `strict` / `module` 等选项会悄悄改变 bundle 字节（例如多出 `"use strict"`），让 CI 的产物同步校验误报。

## CI

- `.github/workflows/ci.yml`：push 到 `main`、PR、手动触发。四个 job 都应在合并前绿（`windows` 目前为回归项，规则集必需检查仍为前三项）：
  - `checks`（ubuntu）：`npm ci` → `npm test` → `typecheck` → `check:release` → `check:hygiene` → `check:ui` → `build:client` + 产物必须与源码同步；
  - `acceptance`（ubuntu）：`fixtures` + `acceptance:1/2/4/5`（假 LLM，零费用、无密钥）；
  - `macOS`：主平台回归，测试 + 四个验收脚本；
  - `windows`：`npm ci` → 测试 → 类型检查 → 版本/卫生检查 → 构建客户端（Windows 路径与平台层回归；原生对话框/解码已在 Win11 ARM64 真机验证）。
- `main` 启用了规则集（name `main`）：改动必须走 PR，`checks (ubuntu)` / `acceptance (ubuntu)` / `macOS` 三项必需检查全绿才能合；禁止强推和删除分支。**不要再直接 `git push origin main`**。发布 tag 不受规则集限制。
- 打 `v*` tag 触发 `release.yml`：重复完整门禁，把 `plugin/` 打成 `dsh-photo-picker-vX.Y.Z.tar.gz` 附到 GitHub Release；tag 必须等于 `v<版本号>`。
- CI **不调用真实模型**，也**不做创造者模式安装 / 浏览器验证**，这两步仍按上面「DSH 环境注意事项」手工执行。
- 依赖必须能被干净 clone 的 `npm ci` 安装：不要用 `file:` / `link:` 指向兄弟仓库（`scripts/check-hygiene.mjs` 会拦）。
- Node 版本以 `.nvmrc` 为准（24.22.3），`package.json` / `plugin/package.json` 的 `engines.node` 与之同步（`^24.22.3 || >=26.13.1`，与 DSH 0.3.0 一致）。

## 发布

- 版本号在两处：根 `package.json` 与 `plugin/package.json`（以及 `package-lock.json` 的根 packages 条目）。
- 发布前：`npm run verify`（测试 / 类型检查 / 版本与卫生检查 / 构建 / 四个验收脚本，已含 `acceptance:5`），确认除用户本地临时文件外工作区干净。
- 发布顺序：
  1. 用 PR 合并 `chore: release X.Y.Z` 版本提交。
  2. 在合并后的 `main` 打并推送 `vX.Y.Z` tag；`release.yml` 会重跑门禁并生成带 bundle 的 GitHub Release。
  3. **npm 发布由维护者手动完成**。Agent 不要自行 `npm publish`；准备好命令并等维护者完成。
  4. 维护者确认 `npm view dsh-photo-picker version` 为目标版本后，再处理插件市场条目。
- npm 发布只从 `plugin/` 目录：`npm run publish:npm`（根仓库 `package.json` 是 private 工作区，不要发布根目录）。
- 仓库默认分支 `main`；推送到 GitHub 前确认 remote 与可见性，不要在公开仓库里放个人照片/路径清单。
- 设计文档与计划随代码一起维护；实现偏离 spec 时在对应 plan 里写「实现状态/偏差」。

### 插件市场（awesome-dsh-plugin）

**不要向 `dsh-market/dsh-market` 提插件条目 PR。** 它只是市场 App，不是目录；插件目录来自 `awesome-dsh-plugin`，市场会读取生成的 catalog，通常一天内自动生效。

发布 GitHub Release 和 npm 完成后：

- 市场仓库：<https://github.com/awesome-dsh-plugin/awesome-dsh-plugin>
- 投稿规范：<https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md>
- 本插件条目：`data/plugins/uoiszero__dsh-photo-picker--plugin.yml`
- 本插件是 monorepo 子包：`url` 指向 `https://github.com/uoiszero/dsh-photo-picker/tree/main/plugin`，名称是 `uoiszero/dsh-photo-picker#dsh-photo-picker`。

流程：

1. 先确认 GitHub Release 和 npm `latest` 都已更新。
2. 只有**描述/分类/图标/安装源**发生变化时才需要改 YAML；纯版本号变化由市场从 npm/GitHub 自动发现，不要为了版本号单独开 PR。
3. 同步 fork `uoiszero/awesome-dsh-plugin` 到 upstream `main`，只在 fork 上开分支。
4. **只改自己的** `data/plugins/uoiszero__dsh-photo-picker--plugin.yml`；不要手改生成的 README，也不要改别人的条目。
5. 一个 PR 最多 3 条市场条目；只提本插件这一条。向 upstream `main` 开 PR，等待 CI 与维护者合并。
6. 合并后市场站点自动重建，不需要再改别的文件；不要向 dsh-market 重复提交条目。

市场元数据的要点：

- **`version` 不写进 YAML**：市场从 npm/GitHub 自动发现版本；不要写 `version` 或手写 `npm:` 字段。
- 没有 npm 时可在 YAML 写 `tarball:`，指向 GitHub Release 的 `https` `.tgz`；本插件已发 npm，不需要。
- 截图由 `plugin/screenshots.json` 和 README 自动采集，不要把绝对截图 URL 写进 YAML。
- `dsh.bundle`（`plugin/package.json`）是收录硬条件；`dsh.client` 单独声明不算可安装。
- 市场 CI 还会检查仓库满 1 天、`dsh-plugin` topic、awesome-lint、README 与 `data/plugins/*.yml` 一致。
- 描述必须只写实际功能，不加营销词；改描述时确保 `en` / `zh` 都准确。
- 如果只是新版本发布、描述未变，通常不需要改 YAML；市场下次构建会从 npm/GitHub 读取新版本。
