# 照片工作台 · dsh-photo-picker

> 一个长在 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）里照片挑选工作台：扫描本机照片，本地预处理去重/过滤/分组，AI 分层粗筛与精评，人工复核后把 keep / maybe 导出成可直接使用的目录；支持跨项目照片墙、AI 运行记录、曲线调整、样片风格模板和可追溯导出。

**版本 0.8.3** · [npm](https://www.npmjs.com/package/dsh-photo-picker) · macOS / Windows · 本机优先 · 源目录只读

### 0.8.3 新增

- 预处理改为有界并发（默认 2–4 张并行）；每张源图只读一遍用于哈希与解码，并从同一份 800px 缓冲派生缩略图、模糊/曝光指标与 dHash，不再对中间 JPEG 反复解码。大目录预处理的读盘与解码次数明显减少，可用 `npm run bench:preprocess` 测量本机吞吐。
- 支持 Sony ARW、Olympus ORF 等相机 RAW：新增进程内 `flashraw`（WASM）解码，优先使用相机内嵌 JPEG 预览，缺失或过小时退回半尺寸 demosaic；不再依赖 macOS `sips` 的机型支持或 Windows Raw Image Extension。DNG / CR2 / CR3 / NEF / RAF / RW2 / PEF / SRW 等一并覆盖。
- 扫描 EXIF 只读文件头 1MiB（读不到时再回退整文件），大 RAW 不再为几个 EXIF 字段整文件读盘。
- 预处理支持暂停/取消与断点续跑；`unreadable` 照片重跑时自动重试，检查点提供「重试失败照片」；进度显示阶段与预计剩余时间，阶段统计记录分格式耗时与失败数。
- RAW 的单图预览、修图、样片提取与 AI 精评同样可用（基于内嵌预览/半尺寸显影，不是 RAW 显影；编辑副本仍最长边 1200px）；修复了精评阶段把 RAW/HEIC 原文件直接交给 sharp 导致 `SCORE_FAILED` 的问题。

### 0.8.2 兼容 DSH 0.4.0-rc.1

- 将 `engines.dsh` 从 `^0.3.0-rc.1` 放宽为 `>=0.3.0-rc.1 <0.5.0-0`，仍保留 DSH 0.3 下限并排除 0.5。
- 在 DSH `0.4.0-rc.1` 上重新加载，确认 Host/Client 激活、侧栏入口和工作台插槽可见，并注册 `photo_picker` / `photo_picker_export`。端到端工作台验证待补，未更改 Node 要求、业务行为、工具参数或项目数据库。
- 查看[兼容检查记录](docs/superpowers/plans/2026-12-27-photo-picker-17-dsh-0.4-version.md)。

### 0.8.1 兼容 DSH 0.3.0

- 适配 [DSH 0.3.0-rc.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1)：面板在 React 19 运行时下正常工作，客户端改用自动 JSX 运行时（`react/jsx-runtime`）。
- 插件声明 `engines.dsh`（`^0.3.0-rc.1`）和 `engines.node`（`^24.22.3 || >=26.13.1`）；**0.8.1 起要求 DSH 0.3.x，DSH 0.2.x 请继续用 0.8.0**。
- 开发依赖对齐 DSH 0.3.0：`@deepseek-ai/dsh-tools` 0.3.0-rc.1、`@deepseek-ai/cordis` 4.2.0；功能、工具参数与项目数据库不变。

### 0.8.0 新增

- 曲线调整：单图新增正方形曲线编辑框，支持 RGB 主曲线、红/绿/蓝通道和亮度曲线；空白处按下即创建并拖动控制点，拖动时显示 4×4 网格，双击删除。
- 内置 7 个曲线预设：柔和对比、强对比、提亮阴影、压暗高光、哑光褪色、暖色胶片、冷青电影；每个预设使用当前图片和当前裁剪实时生成缩略效果图。
- 样片风格模板：在项目照片墙或「全部照片」选中 1–5 张样片，可选一次图片模型分析，生成跨项目全局模板；模型失败回退本地 CDF，应用模板不调用模型。
- 单图工具分组：右栏改为「信息 / 基础 / 曲线 / 预设」四组，默认显示信息，一次只显示当前工具；图片始终留在左侧，保存栏固定在底部。
- 单图 AI 精评：当前单张照片可单独精评或重新精评；`grid_rejected`/弃用照片同样生效，人工判定优先且不会被覆盖，每次精评写入 AI 历史和费用记录。
- 弃用筛选：项目/跨项目「弃用」现在包含网格落选照片，并增加滚动加载兜底与可点击的加载更多，长列表可继续加载。
- 单图精评增加 `subject` 和事实性 `caption` 字段，在信息组展示；`scenes` 仍保持固定分类，不混用开放词汇。
- 修复 EXIF 旋转照片的裁剪比例：方向文案（如 `Rotate 270 CW`）会被正确识别，1:1 等比例按旋转后的预览尺寸计算。

### 0.7.1 修复

- 修复 Node 26 下扫描阶段 `exifr` 打开源文件 `FileHandle` 后未关闭、GC 时导致 DSH 进程退出的问题。扫描读取 EXIF 改为非 chunked 模式，不再依赖 FileHandle。

### 0.7.0 新增

- 新增跨项目照片墙：项目多选、场景标签/判定筛选、按项目或分数排序、轻量大图，以及按筛选结果或勾选照片导出。
- 跨项目导出支持按项目分目录或平铺布局，写单一 aggregate manifest；所有源目录保持只读，原有单项目导出不变。
- 新增项目级 AI 运行记录：grid / rank / score 的模型、状态、耗时、token、调用次数、费用和错误历史。
- 「运行记录」重设计为统一的「阶段检查点 / AI 历史」标签页，记录行、状态、费用和元数据样式一致。
- 导出增加虚拟进度条；有预览数据时按张数/字节/修图数估算，无数据时在剩余进度阶段减速。导出完成自动关闭对话框并在右下角提示。
- 项目列表和项目照片墙在进入/退出详情后保持滚动位置；刷新页面后允许回到顶部。
- radio / checkbox 选项组统一为原生控件样式，导出和场景表单的标签/选项列对齐。

### 0.6.0 新增

- 单图「修图建议」加入手动裁剪：自由裁剪、`4:3` / `5:4` / `1:1` / `16:9` / `16:10` / `3:2` 预设、原图、长短边切换。
- 裁剪框支持拖动移动和 8 个边角把手；拖动时显示井字格，松开隐藏；支持触屏、键盘微调和 aria 标签。
- 裁剪控制区移到图片下方并 sticky，角度滑块、比例图标和「保存并完成」动作栏在同一工作区；打开单图时项目概览折叠为紧凑栏。
- 项目设置支持切换模型路由（默认 `deepseek-official / deepseek-flash`）；Qwen3-VL-Plus / Qwen4-Max 作为备选，兼容不支持 `reasoningEffort` 的模型。
- 后期建议代码完成中英文标签化，补齐 `shadow_lift` / `highlight_recover` / `denoise`。
- 人工裁剪允许小于 18% 的微调；AI 自动配方仍过滤安全微裁。

### 0.5.0 新增

- 场景分类补齐花卉、动物、雕塑/展品；单图可人工修正 1–3 个场景标签并指定主场景，人工标签优先于 AI，可恢复 AI。
- 项目卡片支持删除项目：只删本地工作区、数据库、缩略图和预览，源照片目录不动。
- 导出 manifest 增加 `scenes` / `primary_scene` 和 `editSource`，场景标签与人工修图来源可追溯。
- 修图建议支持内置滑杆微调曝光/对比度/饱和度/锐化/旋转；拖动时实时生成临时预览但不写库，点击保存才写入人工配方，可恢复 AI。
- README 截图更新为当前 UI，并补充响应式/主题矩阵。

### 0.4.0 新增

- 单张精评先判断画面内容（人像/风光/建筑/街拍/活动/其他），再按主场景选择评分重点；不再需要创建项目时选题材。
- 图墙缩略图和单图预览显示 AI 场景标签，图墙支持按场景筛选。
- 图墙改为 200 张/页无限滚动，并使用行级虚拟化，只渲染可视区域；大项目可访问全部照片。
- 单图判定后立即刷新状态标签；修复判定后视图不更新的问题。

### 0.3.0 新增

- 统一 UI 设计系统：来源选择改为等宽 tabs，返回/关闭统一为左上/右上，主操作统一右侧。
- 按钮抽成 primary / secondary / danger / ghost 变体；表单输入与下拉统一 34px 高度、8px 圆角和自定义箭头。
- 图墙工具栏按“筛选 / 排序·数量·撤销”左右分组；加载、错误、空状态统一为 `StateCard`。
- 补窄屏布局、深色主题语义色、键盘焦点与 aria 标签。
- 新增 `check:ui` 门禁：禁止内联按钮样式和散落状态色。
- SMB 网络源入口继续标记「暂不可用」，Plan 3 保持暂停。

### 0.2.0（修图配方）

- 单张精评输出可移植修图配方，内置 sharp 渲染；图片右上角「原图/修图」标签点击切换。
- 九宫格 / 十字线辅助线，可同时显示并记住开关状态。
- 旋转自动裁掉黑角；8–12% 的单边/多边微裁会被过滤，避免“所有照片都裁 8%”。
- 编辑预览 URL 带配方签名，策略变化后不会继续显示浏览器缓存的旧图。

---

## 为什么做这个

现在拍照几乎零成本：手机随手拍、相机连拍、存储便宜，一次旅行或一场活动轻松就是几千甚至上万张。但**拍得越多，选片越痛苦**——人眼逐张过一遍既慢又容易疲劳，真正值得留下的往往只占很小一部分。

这个工具就是把「选片」拆成一条可以自动化的漏斗：

- 本地先做零成本的去重、技术过滤与连拍/同场景分组，把明显不需要的拿掉；
- AI 用「网格粗筛 → 组内排序 → 单张精评」逐层缩小范围，只把真正有竞争力的照片送进下一轮；
- 人工只复核收敛后的候选集，用图墙/单图/组对比快速做最终决定；
- 最后把 keep / maybe 直接导出成可用目录。

目标不是替你做决定，而是让你在几十分钟内看完真正值得看的那几百张。

## 它做什么

```
选照片文件夹
   │
   ├─ 扫描（EXIF / 文件清单）
   ├─ 本地预处理（sha256 去重、模糊/曝光/过小过滤、连拍与同场景分组、缩略图）
   ├─ AI 网格粗筛（4×4 拼图，每格 1 次调用，选出值得进入下一轮的照片）
   ├─ 组内排序（连拍/同场景只保留最好的 1–2 张）
   ├─ 单张精评（六维评分 + keep/maybe/reject + 后期建议 + 修图配方）
   ├─ 人工复核（图墙 / 单图 / 组对比，批量改判与撤销）
   ├─ 校准（盲评 → 精确率 / 召回率 / F1 / 建议阈值）
   └─ 导出（硬链接或复制 + manifest，源目录零写入）
```

所有状态保存在本机 SQLite；任务可暂停、可断点续跑、AI 结果幂等不重复计费。入口是 DSH 左侧栏的「照片工作台 / Photo Picker」，界面语言默认跟随浏览器，可在主屏用「中 / EN」按钮切换。

## 界面预览

![照片工作台项目详情](plugin/assets/screenshots/workbench-overview-2026-11.png)

*项目详情：当前 UI 的返回/主操作布局、场景筛选、AI 场景标签和虚拟图墙；运行记录默认折叠。*

| 单图复核 | 组对比 |
| --- | --- |
| ![单图复核](plugin/assets/screenshots/workbench-single-2026-11.png) | ![组对比](plugin/assets/screenshots/workbench-group-2026-11.png) |
| 六维评分、图片叠加场景标签、理由与后期建议。 | 连拍/同场景按分数排序，确认本组保留哪一张。 |

![导出照片](plugin/assets/screenshots/workbench-export-2026-11.png)

*导出：分桶、硬链接或复制、修图副本；先 dry-run 预览数量与体积，再执行。*

![跨项目照片墙](plugin/assets/screenshots/workbench-global-2026-11.png)

*跨项目照片墙：项目多选、场景/判定筛选、排序、勾选或按筛选结果导出。*

完整响应式/主题截图见 [界面截图矩阵](docs/assets/screenshots/README.md)。

> 截图使用本地生成的合成测试素材与模拟评分，仅用于展示界面，**不含真实照片、个人路径或账号信息**。项目详情与跨项目照片墙已更新为 0.7 UI；其余截图保留作流程示意。

`0.8.2` 起声明的 `engines.dsh` 范围为 `>=0.3.0-rc.1 <0.5.0-0`。其中 `0.3.0-rc.1` 已验证完整流程；`0.4.0-rc.1` 已确认 Host/Client 激活和工具目录，端到端工作台验证待补。`0.8.1` 及更早的发布包只声明 `^0.3.0-rc.1`。

## 功能

- **照片源**：本机目录（系统原生选文件夹对话框 + 应用内目录浏览）。SMB 网络源首版已实现但**暂停入口**：受 macOS 网络卷权限影响，DSH 进程无法列目录（EPERM）；待权限方案确定后恢复。NFS 需先手动挂载；Windows 可使用映射盘或 UNC 路径。数据库、缩略图、预览和网格图始终保存在本地工作区。
- **本地预处理**：精确去重、模糊/曝光/分辨率过滤、dHash 连拍与同场景分组、384px 缩略图、1600px 预览按需生成；有界并发、可暂停续跑，失败项可重试。RAW（ARW/ORF 等）进程内解码。
- **AI 粗筛**：4×4 网格拼图（SVG 编号、不裁切），每格一次调用；解析失败会强化提示重试，仍失败的照片标记为 `grid_error` 进入人工队列，不会消失。
- **模型路由**：项目设置可切换 provider route 与模型；默认仍是 `deepseek-official / deepseek-flash`，Qwen 等作为备选。
- **AI 精评**：组内排序（>6 张分块）→ 单张六维评分 → 阈值收敛；单张精评先判断人像/风光/建筑/街拍/活动/花植物/动物/雕塑展品等场景，再按主场景选择评分重点。坏 JSON 自动重试，人工判定永远覆盖 AI。
- **预算与稳定性**：按 usage 实时计费、预算触顶暂停、并发/重试/退避、离峰开关、自动跑串联阶段、阶段间暂停、断点续跑。
- **弃用筛选**：「弃用」会同时列出精评 reject 和网格粗筛落选（`grid_rejected`）的照片，与项目统计一致；「全部」仍默认隐藏网格落选，避免复核队列被淹没。
- **复核**：图墙筛选/排序/按场景筛选/多选改判/撤销最近 20 步；单图可手动编辑 1–3 个场景标签并指定主场景，人工标签优先；图墙按 200 张/页无限滚动并只渲染可视行；图墙缩略图显示 AI 场景标签；单图 1600px 预览、维度条、理由、后期建议、场景 chips；组对比 6 张/页；`J/K/P/M/X/Space` 快捷键。
- **跨项目照片墙**：「项目 / 全部照片」切换；项目多选，按场景标签、判定筛选，按分数/拍摄时间/项目排序；支持勾选或按当前筛选结果跨项目导出，写单一 aggregate manifest。
- **AI 运行记录**：每个项目记录 grid / rank / score 的模型、状态、耗时、token、调用次数、费用、处理数量和错误码；运行记录统一为「阶段检查点 / AI 历史」两个标签页。
- **导出体验**：虚拟进度条（有预览时按张数/字节/修图数估算，否则在后段减速），完成后自动关闭对话框并显示右下角提示；跨项目导出支持按项目分目录或平铺。
- **滚动位置保持**：项目列表和项目照片墙在进入/退出详情后保持位置，刷新页面后允许回到顶部。
- **精评语义字段**：单图精评除 scenes/score/reason 外，还返回具体的 `subject`（如“黄玫瑰”）和一句事实性 `caption`，在「信息」分组展示；scenes 仍保持固定枚举。
- **单图 AI 精评**：单图右栏可对当前照片单独发起一次精评；`grid_rejected`/弃用照片也可用，已有评分可重新精评。人工判定优先，永不覆盖；结果会更新评分、理由、场景、配方并写入 AI 历史。
- **单图工具分组**：右侧修图栏改为「信息 / 基础 / 曲线 / 预设」四组，默认显示信息，一次只显示当前组；图片留在左侧，保存/恢复固定在底部，不再把所有评分、说明和控件堆在一列。
- **曲线调整**：单图「曲线」是正方形编辑框，支持 RGB 主曲线、红/绿/蓝通道曲线和亮度曲线；鼠标空白处按下即新建并拖动控制点，拖动时显示 4×4 网格，双击删除，端点为纯黑/纯白。曲线在曝光/对比/饱和度之后、锐化之前应用。
- **内置曲线预设**：柔和对比、强对比、提亮阴影、压暗高光、哑光褪色、暖色胶片、冷青电影，开箱即用；每张预设卡用当前图片和当前裁剪实时渲染效果缩略图。
- **样片风格模板**：在「全部照片」或项目照片墙选中 1–5 张样片，提取全局色调/色彩曲线并保存为跨项目模板；可选一次图片模型分析，生成名称、描述和初始色彩参数，模型失败自动回退本地统计。模板应用不调用模型；预设卡同样使用当前图片渲染缩略效果。
- **修图配方**：单张精评可输出与软件无关的结构化配方（裁剪/旋转/曝光/对比/饱和度/锐化），用内置 sharp 引擎生成编辑预览；单图页点击右上角「原图/修图」标签切换，支持九宫格/十字线辅助线；「修图建议」下方直接显示曝光/对比/饱和/锐化/旋转滑杆和手动裁剪：支持自由裁剪、4:3 / 5:4 / 1:1 / 16:9 / 16:10 / 3:2 比例与长短边切换；拖动时实时生成临时预览、不写库，点击保存才写入人工配方，可恢复 AI。导出时可选择“应用修图建议”，输出 JPEG 编辑副本并写进 manifest，源文件保持只读。
- **校准**：按拍摄时间分层抽 80 张盲评，输出 keep 精确率/召回率/F1、三分类一致率、阈值曲线，可一键应用建议阈值。
- **导出**：keep / maybe / reject 分桶，硬链接（跨盘自动回退复制）或复制，保留目录结构或平铺，`manifest.csv` + `manifest.json`（含 `scenes` / `primary_scene`；JSON 还有 `editSource`），导出前后抽样校验源文件未被修改。勾选“应用修图建议”时按配方重新渲染 JPEG（强制复制，不做硬链接）。
- **设置**：模型（图片输入能力检测）、并发、预算、网格规格、阈值、分组参数、阶段间暂停、离峰开关、提示词全文、重跑指定阶段。

## 环境要求

- **macOS**：HEIC 依赖系统 `sips`；RAW（ARW/ORF 等）由进程内 `flashraw` 解码，不再走 `sips`/机型支持表；选文件夹用 `osascript`；「在 Finder 中显示」用 `open`。
- **Windows**：Windows 10/11（x64 / ARM64）；原生对话框与 HEIC 解码走 PowerShell + WIC + `explorer`，需要 PowerShell 5.1。HEIC 依赖系统 HEIF/HEVC 扩展；ARW/ORF 等 RAW 由进程内 `flashraw` 解码，不再依赖 Raw Image Extension（极少数解不了的文件才回退 WIC，仍失败则标记 `unreadable`）。DSH 必须原生运行在 Windows，不要从 WSL 启动，否则系统对话框不可用。
- **DSH**：`0.8.2` 起支持 `>=0.3.0-rc.1 <0.5.0-0`（`0.8.1` 及更早版本仅声明 `^0.3.0-rc.1`）；macOS 用创造者模式会话安装，Windows 用 DSH CLI 安装。Node **24.22.3+**（24.x 线）或 **26.13.1+**（本插件使用内置 `node:sqlite`）。
- **已验证 DSH 版本**：`0.3.0-rc.1`（macOS，完整流程）。Windows 的 0.2.1-rc.3 曾跑通完整原生流程，0.3.0-rc.1 的 Windows 真机冒烟待补。`0.4.0-rc.1` 已确认 Host/Client 激活及工具目录可见，端到端工作台验证待补，见[兼容检查计划](docs/superpowers/plans/2026-12-27-photo-picker-17-dsh-0.4-version.md)。升级 DSH 后建议跑 `npm test` 并打开工作台做一次冒烟。
- 模型路由需支持**图片输入**（默认 `deepseek-official / deepseek-flash`）。不支持图片的模型会在设置里置灰。模型服务由使用者**自备**，插件不内置任何模型或凭据。
- 本仓库开发依赖：`sharp`、`flashraw`、`exifr`、`nanoid`、`esbuild`；测试用 `node:test`。

## 安装

### 从 npm 安装（推荐）

```bash
dsh plugin --profile web add dsh-photo-picker
dsh web
```

npm 包里包含构建产物，不需要本地 clone，也不会触发源码安装的构建授权。

### 从源码安装（开发）

1. 克隆并安装依赖：

```bash
git clone https://github.com/uoiszero/dsh-photo-picker.git
cd dsh-photo-picker
npm install
```

2. （可选）修改客户端后重新构建；仓库已包含构建产物 `plugin/dist/client.js`：

```bash
npm run build:client
```

3. 在 DSH 的**创造者模式**会话里安装 bundle（需要批准）：

```text
plugin_manager action=install_bundle target=<abs-path>/dsh-photo-picker/plugin
```

4. 如果返回 `restart-required`，重启 DSH Web 后重开会话。侧栏出现「照片工作台 / Photo Picker」即安装成功。

> 插件安装在 profile 的 `link:` 依赖上，源码改动在 Host 侧需要 disable/enable 插件或重启 DSH；Client 侧重新 build 后刷新页面即可。

### Windows 安装

Windows 同样优先走 npm 包：

```powershell
dsh plugin --profile web add dsh-photo-picker
dsh web
```

如果需要改插件源码，再安装本地 checkout：

```powershell
npm install -g pnpm@11.28.5
npm install -g @deepseek-ai/dsh@0.3.0-rc.1

git clone https://github.com/uoiszero/dsh-photo-picker.git C:\work\dsh-photo-picker
cd C:\work\dsh-photo-picker
dsh plugin --profile web add .\plugin
dsh web
```

`0.3.0-rc.1` 是当前验证过的 DSH 版本；后续 DSH 升级后需要重新做一次冒烟。系统目录对话框可能出现在 DSH 窗口下层，`Alt+Tab` 或最小化 DSH 即可，见「已知限制」。

## 使用

1. 点侧栏「照片工作台」，右上角「新建项目」，选照片文件夹，设项目名/预算。
2. 点 **自动跑（扫描→精评）**，整个流程会自动执行；结束会弹出完成/暂停提示，右侧检查点保留每阶段统计与抽样。
3. 需要单独控制时用 **单步运行** 菜单：扫描 / 预处理 / 网格粗筛 / 组内排序 / 单张精评。
4. 在「复核」区筛选 keep/maybe/reject，多选后批量判定；双击/点缩略图进入单图，`G` 进入组对比；单图内可点「编辑场景」修正 AI 标签。
5. 打开 **全部照片**：跨项目按项目/场景/判定筛选，点缩略图看大图；可直接导出当前筛选或勾选照片。
6. 项目详情展开 **运行记录**：在「阶段检查点」和「AI 历史」间切换，查看模型、token、费用和失败信息。
7. 单图「修图建议」里展开 **曲线**：试内置预设，或手动画 RGB/红/绿/蓝/亮度曲线；「全部照片」或项目照片墙选 1–5 张样片可提取自己的风格模板。
8. 觉得阈值不准时点 **开始校准**：盲评若干张后看报告，一键应用建议阈值。
9. 点 **导出**：选目标目录、分桶与硬链接/复制，先看 dry-run 汇总，再执行；跨项目导出使用「全部照片」页面。
10. 项目卡片右上角的垃圾桶图标（悬停/聚焦显示）会移除本地工作区、数据库和缩略图；源照片不会被删除。

### 快捷键

| 位置 | 按键 | 作用 |
|---|---|---|
| 单图 | `J` / `K` | 下一张 / 上一张 |
| 单图 | `P` / `M` / `X` | 保留 / 待定 / 弃用 |
| 单图 | `G` | 进入组对比 |
| 单图 | `Space` / `Esc` | 返回图墙 |
| 组对比 | `1–6` | 选中本页某一张 |
| 组对比 | `Enter` | 确认本组（选中 keep，其余 reject） |
| 组对比 | `X` | 全组弃用 |
| 组对比 | `←/→` | 上一组 / 下一组 |

## 架构

```
Harness Web UI
└── Client 插件（侧栏菜单 + 主区域页面，React）
      │  HTTP（loopback）+ SSE
┌─────▼──────────────────────────────────────────────┐
│ Host 插件 dsh-photo-picker（Cordis）                │
│  PhotoPickerService（ctx.photoPicker）              │
│  source.js  本机只读照片源                           │
│  scan.js → preprocess.js                            │
│  pipeline.js + grid.js + llm.js + parse.js          │
│  review.js / calibration.js / export.js             │
│  orchestrator.js（自动跑 / stagePause）              │
│  storage：node:sqlite + 本地缩略图/预览/网格图        │
│  webServer：HTTP API + 媒体路由 + SSE                │
│  tools：photo_picker / photo_picker_export           │
└─────────────────────────────────────────────────────┘
```

- **单一事实来源**：所有状态在项目 SQLite（`~/Pictures/PhotoPicker/<项目>/db.sqlite`）；Client 与 agent 工具读写同一服务。
- **判定优先级**：人类决策 > AI 决策 > 单张评分 > 默认 `maybe`。
- **数据表**：`projects / photos / groups / grids / stage_runs / assessments / photo_scene_overrides / photo_recipe_overrides / decisions / exports / errors / mounts / calibration_reports`。
- **幂等**：扫描按 `(project_id, rel_path)` upsert；AI 结果按 `(target_kind, target_id, stage, model_id, prompt_version)` 去重；重跑只补缺、不重复计费。

### 主要 HTTP API（loopback，仅本机）

| 路由 | 用途 |
|---|---|
| `GET/POST /photo-picker/api/projects` | 列表 / 建项目 |
| `GET/PATCH/DELETE /photo-picker/api/projects/:id` | 详情 / 改设置 / 删除项目及本地工作区 |
| `POST /photo-picker/api/projects/:id/actions` | 单阶段、`pause`、`cancel`、`run_all` |
| `GET /photo-picker/api/projects/:id/photos` | 项目图墙（筛选/排序/分页） |
| `GET /photo-picker/api/photos` | 跨项目照片墙（项目/场景/判定筛选、分页） |
| `POST /photo-picker/api/photos/export/preview\|run` | 跨项目导出 dry-run / 执行 |
| `GET /photo-picker/api/projects/:id/photos/:pid` | 单张详情（含组内排名） |
| `PATCH /photo-picker/api/projects/:id/photos/:pid/scenes` | 人工修正场景标签 / 主场景 |
| `PATCH /photo-picker/api/projects/:id/photos/:pid/recipe` | 保存 / 恢复人工修图配方 |
| `POST /photo-picker/api/projects/:id/photos/:pid/edit-preview` | 拖动滑杆时的临时预览（不写库） |
| `POST /photo-picker/api/projects/:id/decisions` | 人工改判（`auto` 可撤销到自动判定） |
| `GET /photo-picker/api/projects/:id/groups[/:gid]` | 组列表 / 组详情 |
| `GET /photo-picker/api/projects/:id/stats` | 判定计数 + 分数直方图 |
| `GET /photo-picker/api/projects/:id/checkpoints` | 阶段检查点 |
| `GET/POST /photo-picker/api/projects/:id/calibration[/sample]` | 校准样本 / 报告 |
| `GET /photo-picker/api/projects/:id/ai-runs` | AI 阶段历史（分页） |
| `POST /photo-picker/api/projects/:id/photos/:pid/score` | 单张精评（含弃用/网格落选，人工判定优先） |
| `GET/POST /photo-picker/api/style-presets` | 全局风格模板列表 / 从样片提取 |
| `DELETE /photo-picker/api/style-presets/:id` | 删除自定义风格模板 |
| `POST /photo-picker/api/projects/:id/export/preview\|run` | dry-run / 导出 |
| `GET /photo-picker/api/prompt`、`/models` | 提示词全文 / 模型目录 |
| `GET /photo-picker/media/thumb\|preview\|edit/...` | 缩略图 / 预览图 / 编辑预览 |
| `GET /photo-picker/api/projects/:id/events` | SSE 进度与费用 |

## 费用与隐私

- **参考价格**（本机 cost-meter，2026-11）：离峰输入 ¥1/M、输出 ¥4/M、缓存命中 ¥0.02/M；工作日 9–12、14–18 高峰 ×2。5 万张、保留 25%、粗筛入选 30% 的量级，离峰大约 **¥5–10**（默认预算 ¥30）。
- 实际费用按每次响应的 usage 结算；到达预算会暂停在检查点，可以自行提高预算继续。
- **照片只在评估时以缩放后的网格图/单图发送给模型**；不上传原文件、EXIF 全量或数据库。API Key 由 DSH 凭据提供，插件不读取、不落库。
- 源目录**只读**；导出目标由用户显式选择；HTTP 只监听 loopback。

## 免责声明

- **自备模型**：本项目只提供本机照片管理与 AI 辅助筛选的工作台，**不内置、不代理、不转售任何模型服务**，也不附带模型权重或 API Key。使用者需自行准备模型服务（账号、凭据与额度），并自行承担调用产生的费用。
- **第三方条款**：通过 DSH 路由或任何第三方模型服务使用本插件时，必须遵守对应提供方的用户协议、服务条款、可接受使用政策、隐私政策与计费规则。不同模型和地区对图片输入、人物照片、生成内容的要求不同，请在使用前自行确认。
- **责任边界**：开发者不控制第三方模型服务，不对模型输出、服务可用性、费用争议、数据合规、隐私、版权或使用过程中产生的其他法律风险承担责任。请在符合当地法律法规与平台条款的前提下使用；涉及人物照片、敏感场景或商业交付时，请自行取得必要授权，并对最终结果做人工复核。
- **按现状提供**：本项目按「现状」（as-is）提供，不附带任何明示或默示的担保。本节不构成法律意见，如有疑问请咨询专业法律人士。

## 开发

```bash
npm install              # 安装依赖
npm test                 # 162 个单元/集成测试（node:test）
npm run typecheck        # TSX 类型检查（tsc --noEmit）
npm run build:client     # 打包 plugin/src/client -> plugin/dist/client.js
npm run fixtures         # 生成 120 张测试夹具到 /tmp/pp-fixtures
npm run acceptance:1     # 本机扫描/预处理验收
npm run acceptance:2     # AI 流水线端到端（mock LLM，不产生费用）
npm run acceptance:4     # 复核/改判/导出/源零写入验收
npm run acceptance:5     # 修图配方渲染与编辑副本导出（mock LLM，不产生费用）
npm run check:release    # 三处版本号一致（打 tag 时还要与 tag 一致）
npm run check:hygiene    # 个人路径 / 密钥 / 数据库 / 本地 file: 依赖
npm run check:ui         # 禁止内联按钮样式与散落状态色
npm run verify           # 以上全部串一遍，与 CI 同一套门禁
```

- Host 侧是普通 ESM JavaScript（不编译）；Client 是 TSX，由 esbuild 打包成 DSH 的 `window.__ModuleLoader__` 格式并提交。
- 测试与验收脚本都不会调用真实模型；需要真实调用时请自行确认费用（16 张真实照片约 ¥0.05）。
- 更多实现细节、验收记录与后续计划见 [`docs/superpowers/`](docs/superpowers/)。

### CI

GitHub Actions（`.github/workflows/ci.yml`）在 push 到 `main` 与 PR 上跑四个 job：

| job | 内容 |
| --- | --- |
| `checks`（ubuntu） | `npm ci` → 测试 → 类型检查 → 版本/卫生检查 → UI 检查 → 构建客户端，并断言 `plugin/dist/client.js` 与源码同步 |
| `acceptance`（ubuntu） | fixture + `acceptance:1/2/4/5`（假 LLM，零费用、无密钥） |
| `windows` | `npm ci` → 测试 → 类型检查 → 版本/卫生检查 → 构建客户端（Windows 路径与平台层回归） |
| `macOS` | 主平台回归：测试 + 四个验收脚本 |

`main` 已启用规则集：改动必须走 PR，上表三个 job 全绿才能合并；禁止强推和删除分支。发布 tag 不受规则集限制。

打 `v*` tag 时 `release.yml` 会重跑完整门禁，并把 `plugin/` 打成 `dsh-photo-picker-vX.Y.Z.tar.gz` 附到 GitHub Release（解压目录即可作为 `plugin_manager action=install_bundle` 的 `target`）。CI **不会**调用真实模型，也不做创造者模式安装与浏览器验证，这两步仍按 [`AGENTS.md`](AGENTS.md) 手工执行。

### 目录结构

```
plugin/
├── index.js                # Host 入口
├── cordis.patch.yml        # bundle 安装时插入的 Loader 行
├── package.json            # bundle 清单（dsh.bundle / dsh.client）
├── locale/{zh,en}.json     # 插件元数据文案
├── src/host/               # 服务、扫描、预处理、AI 流水线、复核、校准、导出
├── src/client/             # 工作台 UI（React + TSX）与词典
├── dist/client.js          # 构建产物
└── test/                   # node:test 测试
scripts/                    # 构建、夹具、验收脚本
docs/superpowers/           # 设计 spec 与执行计划
```

## 后续计划

1. **更精确的修图建议（可移植配方）**
   已实现：模型在单张精评里输出裁剪/校正/曝光/对比/饱和度/锐化的结构化配方，插件用内置 sharp 引擎生成预览与 JPEG 副本；单图页可微调并保存人工配方，也可手动自由裁剪/选比例，或恢复 AI。v1 只做全局调整；RawTherapee/GIMP 适配器与局部修图后续再加。详见 [Plan 5](docs/superpowers/plans/2026-11-13-photo-picker-05-edit-recipes.md) 与 [Plan 10](docs/superpowers/plans/2026-11-18-photo-picker-10-editable-recipes.md)。

2. **人物识别分组**
   按人物聚合同一场活动/婚礼里的照片，方便逐人筛选与交付。计划在本地做人脸检测与特征聚类（照片不出本机，可选开启），并把人物分组接进现有的图墙、组对比与导出流程。

## 已知限制

- **Windows 系统目录对话框可能显示在 DSH 窗口下层**（UTM + Win11 ARM 上已复现）：已加 TopMost owner 与单飞防止重复弹窗，但个别窗口环境仍需 `Alt+Tab` 或最小化 DSH 才能看到对话框。
- **网络源**：SMB 首版暂停，UI 入口暂隐藏；当前仍以本机目录/已挂载路径为主。NFS 自动连接尚未实现。
- 图墙按 200 张/页无限滚动，并只渲染可视行；超大项目仍建议用筛选收敛。
- 组对比每页 6 张，超过需要翻页。
- 校准复用已经评分的照片，不会为了校准重新跑一遍 L1–L3。
- 修图配方 v1 只做全局调整（裁剪/旋转/曝光/对比/饱和度/锐化）；人工微调覆盖全局参数，支持自由裁剪与比例预设。不做局部蒙版、污点修复或 RAW 显影。
- HEIC 的编辑副本走平台解码回退；RAW 使用相机内嵌 JPEG 预览或半尺寸 demosaic。编辑副本最长边为 1200px，不保留原始分辨率；需要更大余量时先用其他工具转成 JPEG 再导入。
- 插件面向单用户本机，没有多人协作/权限体系。
- 跨项目导出只写目标目录的 aggregate manifest，不写入各项目级 `exports` 历史。
- Node 22.23+ 为基准；Node 26 的扫描路径已单独回归验证。

## 文档

- 设计 spec：[docs/superpowers/specs/2026-11-04-photo-picker-workbench-design.md](docs/superpowers/specs/2026-11-04-photo-picker-workbench-design.md)
- 执行计划：
  - [Plan 1：骨架与本机预处理](docs/superpowers/plans/2026-11-04-photo-picker-01-foundation.md)
  - [Plan 2：AI 批量流水线](docs/superpowers/plans/2026-11-04-photo-picker-02-ai-pipeline.md)
  - [Plan 4：复核、改判与导出](docs/superpowers/plans/2026-11-04-photo-picker-04-review-and-export.md)
  - [Plan 5：可移植修图配方](docs/superpowers/plans/2026-11-13-photo-picker-05-edit-recipes.md)
  - [Plan 3：网络照片源](docs/superpowers/plans/2026-11-15-photo-picker-03-network-sources.md)
  - [Plan 6：UI 统筹整改](docs/superpowers/plans/2026-11-15-photo-picker-06-ui-consistency.md)
  - [Plan 7：逐张场景自适应评分](docs/superpowers/plans/2026-11-15-photo-picker-07-scene-aware-scoring.md)
  - [Plan 8：照片墙分页与虚拟化](docs/superpowers/plans/2026-11-15-photo-picker-08-wall-virtualization.md)
  - [Plan 9：场景标签人工修正与删除项目](docs/superpowers/plans/2026-11-18-photo-picker-09-scene-overrides-export-delete.md)
  - [Plan 10：可微调修图建议](docs/superpowers/plans/2026-11-18-photo-picker-10-editable-recipes.md)
  - [Plan 11：模型路由选择](docs/superpowers/plans/2026-11-21-photo-picker-11-model-route.md)
  - [Plan 12：手动裁剪](docs/superpowers/plans/2026-11-21-photo-picker-12-manual-crop.md)
  - [Plan 13：AI 运行记录与跨项目照片墙](docs/superpowers/plans/2026-11-21-photo-picker-13-ai-runs-global-wall.md)
  - [Plan 14：曲线调整与样片风格模板](docs/superpowers/plans/2026-11-23-photo-picker-14-curves-style-presets.md)
  - [Plan 15：精评 subject/caption 与信息优先](docs/superpowers/plans/2026-11-24-photo-picker-15-subject-caption-info-first.md)
  - [Plan 16：适配 DSH 0.3.0-rc.1](docs/superpowers/plans/2026-12-13-photo-picker-16-dsh-0.3-compat.md)
  - [Plan 17：DSH 0.4.0-rc.1 版本声明](docs/superpowers/plans/2026-12-27-photo-picker-17-dsh-0.4-version.md)

## 版本

0.8.2（兼容 DSH 0.4.0-rc.1）：放宽 `engines.dsh` 为 `>=0.3.0-rc.1 <0.5.0-0`，确认 Host/Client 激活和工具目录；Node 要求、功能与数据不变。

0.8.1（兼容 DSH 0.3.0）：引擎声明 `engines.dsh ^0.3.0-rc.1` / `engines.node ^24.22.3 || >=26.13.1`，客户端切到 React 19 自动 JSX 运行时，开发依赖对齐 DSH 0.3.0（dsh-tools 0.3.0-rc.1 / cordis 4.2.0），功能不变。

0.8.0（曲线 + 风格模板 + 单图精评）：五通道曲线与 7 个内置预设、AI 样片风格模板、单图工具分组、弃用/网格落选单图精评、subject/caption、弃用列表分页兜底与 EXIF 裁剪修复。

0.7.1（Node 26 扫描修复）：修复 exifr 在 Node 26 下的 FileHandle 泄漏，扫描/自动跑不再因 GC 退出。

0.7.0（跨项目照片墙 + AI 历史 + 跨项目导出）：项目多选照片墙、场景/判定筛选、跨项目导出与唯一 manifest；项目 AI 运行记录和统一运行记录 UI；导出进度/完成提示；列表与图墙滚动位置保持。

0.6.0（手动裁剪 + 聚焦单图 + 模型路由）：自由裁剪、比例预设与长短边切换，裁剪控制 sticky，单图聚焦模式；项目可切换 DeepSeek/Qwen 路由，人工微裁保留。

0.5.0（人工修正 + 可微调修图 + 删除项目）：场景标签人工修正、删除项目、manifest 场景/修图来源；修图建议滑杆拖动即时预览、保存才落库。

0.4.0（逐张场景 + 大图墙）：按照片内容自适应评分、场景标签/筛选、单图状态刷新；图墙分页与行虚拟化。

0.3.0（UI 统筹）：统一按钮/表单/返回关闭/状态展示，补齐窄屏、深色主题、aria 与 `check:ui` 门禁；SMB 入口继续暂停。

0.2.0（修图配方）：单张精评输出可移植修图配方（裁剪/旋转/曝光/对比/饱和/锐化），内置 sharp 渲染、原图/修图标签切换、九宫格/十字线辅助线，导出可生成 JPEG 编辑副本；旋转自动去黑角，8–12% 微裁会被过滤，编辑预览带配方签名缓存失效。

0.1.0（首个可运行版本：本机照片 → AI 分层筛选 → 人工复核 → 导出）。

## 许可证

本项目采用 [MIT 许可证](LICENSE)。Copyright (c) 2026 uoiszero。
