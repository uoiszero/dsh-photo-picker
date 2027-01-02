# Plan 18：预处理提速与 RAW（ARW/ORF）支持

- 日期：2027-01-02
- 版本：0.8.3
- 状态：**实现完成**；真实 ARW/ORF 样本验收已通过（见文末），Windows 真机 RAW 路径与 DSH 面板 UI 冒烟待维护者复核

## 问题

用户反馈「预处理效率很低，2000 多张处理了很久，RAW 格式都处理不了，索尼的 ARW 和奥巴的 ORF 都不行」。

代码层面定位到四个原因：

1. `preprocess.js` 逐张 `for…await`：sha256 → `deriveImage` → 写库，总时长是单张耗时之和；且没有把 `AbortSignal` 传进预处理，暂停无效。
2. `deriveImage` 对同一源图先 `originalSize()`（RAW 起一次 `sips -g`），再 `decodeToJpeg()`（再起一次 `sips`），随后对中间 JPEG 又跑 3 条 `sharp` 管线；即 2 个 `sips` 子进程 + 4 次解码/张。
3. RAW 没有真正的解码器：macOS 依赖 `sips`/ImageIO 的机型支持（ARW/ORF 不稳定），Windows 依赖 WIC + Raw Image Extension 且每张启动一次 PowerShell；缺扩展即 `unreadable`。
4. `scan.js` 的 `exifr.parse(path, { chunked:false })` 整文件读入，大 RAW 为几个 EXIF 字段先读一遍整文件。失败后的 `unreadable` 行又不在待处理 SQL 里，重跑永不重试。

## 决策

- 新增纯 WASM 依赖 `flashraw`，**锁定 `0.7.3`**（Node ≥18 原生入口、无原生编译、无安装脚本，MIT/Apache-2.0；覆盖 ARW/ORF 等约 40 种 RAW，提供元数据、内嵌 JPEG 预览、半尺寸 demosaic、`previewFallback`）。对用户运行时完全离线。
- 解码优先级：`sharp`（JPEG/PNG/WebP）→ RAW 走 `flashraw` → 仍失败再走旧平台回退 `sips`/WIC → 仍失败标记 `unreadable`。HEIC 仍走 `sips`/WIC。
- RAW **优先使用相机内嵌 JPEG 预览**（免传感器解码，快），只接受 `mimeType === 'image/jpeg'` 且长边 ≥ `min(1024, 原图长边)` 的预览；否则用 `demosaic: 'half-size'`。**原图尺寸始终取 `flashraw` 的 `metadata.width/height` 并按方向 5–8 交换宽高**，防止小预览导致 `filtered_small`。
- RAW 取内嵌预览/半尺寸显影，不做 RAW 显影、白平衡或 16-bit 编辑；修图副本仍最长边 1200px。这符合选片场景（判断的是相机渲染出来的画面）。
- 一次性把 `images.js` 收敛为：每张源图只解码一次到 ≤800px sRGB 缓冲，同一缓冲派生缩略图、指标与 dHash；源文件只读一遍同时算 sha256 与解码（>256MB 才退回流式哈希）。
- 预处理并发池默认 `clamp(floor(availableParallelism()/2), 2, 4)`（8 核及以上 4、4 核 2；RAW WASM 内部也吃多线程，所以不再叠加），`PP_PREPROCESS_CONCURRENCY` 可覆盖。**结果按 `rel_path` 顺序提交**，保持「路径字典序最小者保留」的精确去重确定性。
- 待处理集合加入 `unreadable AND dhash IS NULL`，重跑自动重试失败项；复用现有 `photos.state/error` 与 `errors` 表，**不改数据库 schema**。

## 改动

- 依赖与锁文件：根 `package.json`、`plugin/package.json`（供 npm 发布包安装）、`package-lock.json`。
- Host：
  - 新增 `plugin/src/host/raw.js`：`decodeRaw`、`applyOrientation`、`orientedSize`；`finally` 中 `close()`；错误统一为 `RAW_DECODE_FAILED`。
  - `images.js`：`decodeToJpeg` 增加 RAW/`format` 分支与平台兜底；`deriveImage` 单次解码派生（800px RGB → 缩略图/指标/dHash），返回 `source`；`renderPreview` 支持 RAW。
  - `preprocess.js`：有界并发池、一次性读盘、批提交（25 张或 250ms）、200ms 节流进度（带 `elapsedMs/etaMs/rate/errors`）、`signal` 暂停/取消、`unreadable` 重试、分格式统计与解码来源统计、分组汉明距离改用 32 位字 + popcount。
  - `scan.js`：EXIF 只读文件头 1MiB（`readHead` 自行打开/关闭，避免 Node 26 `FileHandle` 泄漏），解析不到再回退整文件；EXIF 解析 4 并发。
  - `service.js`：把 `controller.signal` 传给 `preprocessProject`。
  - `edit.js`：RAW/HEIC 直接走 `decodeToJpeg`，不再先探测 sharp metadata。
  - `source.js`：RAW 扩展名补齐 `crw/nrw/sr2/srf/ori/rwl/pef/srw`。
- Client：进度行显示阶段与 ETA；预处理检查点失败时显示「重试失败照片」按钮；`locales.js` 中英同步。
- 脚本：`scripts/acceptance-raw.mjs`（`PP_RAW_DIR=… npm run acceptance:raw`，未提供目录时跳过，不纳入 `verify`；校验 ARW/ORF 均非 `unreadable`、有缩略图、尺寸 > 0、源文件 sha256 不变）、`scripts/bench-preprocess.mjs`（合成 JPEG 默认 200 张或 `PP_BENCH_DIR` 指定目录，打印扫描/预处理耗时与吞吐）。
- 文档：README、AGENTS.md、设计文档 §8.1/§8.2/技术栈/风险表。

## 测试与验证

新增/调整的自动化测试（共 177 个，全部通过）：

- `raw.test.js`：`applyOrientation` 对 8 个 EXIF 方向与 sharp 自动定向逐像素一致；`orientedSize`；预览直出（不 demosaic、≤edge、方向正确）、小预览回退半尺寸 demosaic、`previewFallback` 来源、失败时 `close()` 与错误码；用 flashraw 仓库的 9.6KB 合成 NEF 夹具（MIT/Apache-2.0，见 `plugin/test/fixtures/README.md`）跑真实 `flashraw` 解码与 `deriveImage`。
- `scan.test.js`：真实带 EXIF 方向的 JPEG 走文件头路径。
- `preprocess-parallel.test.js`：并发上限与并发实际发生、乱序完成仍保持确定性去重、坏文件隔离与重试、暂停落盘/续跑、暂停统计、`PP_PREPROCESS_CONCURRENCY`。
- `images.test.js`：EXIF 方向下的原图尺寸与 `source` 字段。
- 既有 162 个测试全部保留通过。

已执行：

- `npm test`：177 pass / 0 fail
- `npm run typecheck`、`npm run build:client`
- `npm run verify`：通过（测试 / 类型检查 / 版本 / 卫生 / UI / 构建 / fixtures / acceptance 1、2、4、5）
- `PP_BENCH_COUNT=20 npm run bench:preprocess`（Apple Silicon，合成 3000×2000 噪声 JPEG）：扫描 35ms、预处理 332ms、约 3614 张/分钟、并发 4、`sharp` 解码 20 张。该数字只说明脚本可用与本机量级；真实的「改造前 vs 改造后」对比需在同一台机器上用同一目录分别跑 0.8.2 与本版本。

## 偏差 / 实现说明

- 相对批准计划：平台回退被放在 `images.js` 的 `decodeRawOrPlatform` 里（RAW 解码失败时合并两段错误信息），而不是放在 `raw.js` 内，保持 `raw.js` 只负责 `flashraw`。
- 冒烟发现 `FlashRaw.open` 是依赖 `this` 的静态方法，把它裸传给默认参数再调用会报 `this is not a constructor`；已在 `raw.js` 改为显式调用 `FlashRaw.open(input)`，并加入真实夹具集成测试防止回归。用公开 Canon DNG 实测：内嵌预览路径返回 3960×2640 原图尺寸、800px JPEG；同一 DNG 在 flashraw 失败时也能走平台回退（已单独观察到 `source: 'platform'`）。
- 灰度改在 JS 里按 BT.601 从 800px RGB 计算（不再让 sharp 单独 `.grayscale()`），dHash 仍用 libvips 对 800px RGB 做 9×8 resize；指标与分组仍是启发式阈值，既有夹具与验收计数不变。
- 预览尺寸阈值用 `min(1024, 原图长边)`，对极小 DNG 不会因为要求 1024 而永远跳预览。
- `acceptance:raw` 未纳入 `verify`：仓库不提交真实相机样片，CI 没有可用的 ARW/ORF；CI 的 RAW 覆盖为注入假解码器的单测 + `flashraw` 安装/导入。

## 真实样片验收（2027-01-02，已完成）

样片只下载到 `/tmp/pp-raw-samples/`（不进仓库）：

- 10 张 Sony ARW（rawsamples.ch）：ILCE-7RM2、ILCE-7M2、DSC-ILCE-6000、ILCA-77M2、SLT-A77V、SLT-A99V、NEX-6、NEX-7、DSC-RX100M3、DSC-RX100M4。
- 10 张 Olympus ORF：AQUINTERO446/om-orf-cc0-samples（CC0；OM System OM-1 ×7、OM-5 Mark II ×1，SHA-256 全部匹配）+ rawsamples.ch（Olympus E-M1、E-M10 Mark II）。

`PP_RAW_DIR=/tmp/pp-raw-samples npm run acceptance:raw` 结果：

- scan 20/20，耗时 10ms；preprocess 513ms、并发 4、失败 0；20 张 `byFormat.raw` 平均 98ms，`sources.preview = 20`（全部走内嵌 JPEG 预览）。
- 状态 18 `ok` + 2 `filtered_blur`；所有 ARW/ORF 均产出缩略图、原图尺寸（如 ILCE-7RM2 7952×5304、OM-1 按方向 3888×5184）>0，源文件 sha256 校验不变。
- 强制关闭预览后的 demosaic 回退补测：ILCE-7RM2 ARW 165ms、OM-1 ORF 160ms 解出 800px JPEG，`source: 'demosaic'`，尺寸与方向正确。
- `renderPreview` 对 ORF 生成 1200×1600 JPEG 正常；`deriveImage` 对 42MP ARW 返回 7952×5304、缩略图与 dHash 正常。

## 后续修复：AI 精评对 RAW/HEIC 报 `SCORE_FAILED`

真实项目「测试 RAW」单图精评 `olympus/PB290088.ORF` 时报「精评失败」。查库确认 `score` 阶段 `SCORE_FAILED: Input file contains unsupported image format`：精评走 `service.loadPhoto` 返回的源文件路径，`model-image.js` 直接用 `sharp(源文件)` 生成 1300px 附件，RAW/HEIC 无法被 sharp 读取；网格/排序用缩略图所以不受影响。

修复：`model-image.js` 的 `renderPhotoForModel` 对 `raw`/`heic`（以及 sharp 解不了的输入）改走 `decodeToJpeg`（RAW→flashraw，HEIC→平台回退），`decodeToJpeg` 新增 `edge` 参数以便按 1300px 出图。补了两条测试：`grid.test.js` 用真实 NEF 夹具验证 `renderPhotoForModel`，`pipeline.test.js` 验证 `runScoreStage` 能对 RAW 照片完成精评写入；并对 `olympus/PB290088.ORF` 实测生成 975×1300 JPEG 附件。项目里之前 `score_failed` 的照片重跑评分阶段会被重新纳入。

## 待人工验收

1. Windows 11 真机在**未安装 Raw Image Extension** 时验证 ARW/ORF 的扫描、预处理、预览、修图预览；HEIC 仍需系统 HEIF/HEVC 扩展。
2. 在 DSH 里 disable → enable photo-picker 后刷新面板，确认预处理进度显示 ETA/阶段、检查点「重试失败照片」可用、暂停后项目状态为 `paused` 且再次开始能续跑。
3. 如后续拿到 2000+ 张真实目录，用 `PP_BENCH_DIR=<目录> npm run bench:preprocess` 与 0.8.2 同目录对比，记录实际提速幅度。
