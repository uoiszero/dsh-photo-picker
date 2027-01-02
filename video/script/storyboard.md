# 分镜表 · 60 秒横屏版

- **画幅** 1920×1080 / 30 fps / H.264
- **素材** 3840×2160 PNG（= 1920×1080 CSS @DPR 2），与成片同比例，零裁切
- **配音** `video/audio/vo-draft.wav`（24 kHz 单声道）→ 成片前重采样 48 kHz
- **总长** 57.82 s（10 段配音 + 9 处 250 ms 留白）
- **采集工具** `node video/script/capture.mjs`

> 时间码以 `video/audio/timeline.tsv` 为准，改稿后重跑 `assemble` 会刷新，本表跟着改。

## 总表

| 镜 | 起–止 | 时长 | 段 | 画面 | 运动 | 字幕 |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | 0.000–3.840 | 3.84 | s01 | 图墙满屏（大量缩略图） | 纵向缓推，模拟"翻不完" | 一次旅行，几千张 |
| 02 | 4.090–9.090 | 5.00 | s02 | 项目摘要 + 五阶段条 | 从整页推到摘要卡（1.0→1.15） | 把选片拆成一条漏斗 |
| 03 | 9.340–15.900 | 6.56 | s03 | 运行记录：扫描 / 预处理两行 | 停在两行上，轻微右移 | 本地去重 · 过滤 · 分组 |
| 04 | 16.150–22.710 | 6.56 | s04 | 运行记录：网格粗筛行（入选/落选/秒数） | 定格 + 数字区微推 | 4×4 网格，一次看 16 张 |
| 05 | 22.960–27.480 | 4.52 | s05 | 组对比（连拍 3 张） | 静态，仅 0.5% 呼吸感 | 同组只留最好的一两张 |
| 06 | 27.730–34.170 | 6.44 | s06 | 单图页：六维评分 + 修图建议 | 从顶部滚到底部（一次） | 逐张打分 + 修图建议 |
| 07 | 34.420–40.100 | 5.68 | s07 | 图墙多选 + 批量判定条 | 选中后停住 | 图墙 · 单图 · 组对比 |
| 08 | 40.350–46.990 | 6.64 | s08 | 导出弹窗 dry-run 结果 | 从 0 到 N 的数字变化 | 先预览，再硬链接导出 |
| 09 | 47.240–53.120 | 5.88 | s09 | 设置抽屉：预算 / 并发 / 阶段暂停 | 抽屉内向下滚 | 预算 · 暂停 · 断点续跑 |
| 10 | 53.370–57.570 | 4.20 | s10 | 侧栏图标 + 片尾卡 | 图标栏淡入，片尾静止 | 装在 DeepSeek Harness 里 |

## 逐镜采集步骤

采集前：`node video/script/capture.mjs x --list` 确认目标标签页，记下 targetId 前缀（下文用 `--target=<前缀>`）。

### 01 图墙满屏

```bash
node video/script/capture.mjs video/shots/01-wall.png --target=<前缀> --wait=600
node video/script/capture.mjs video/shots/01-wall-scroll.png --target=<前缀> --scroll=420 --wait=500
```

动效建议：`zoompan` 纵向平移 1.0→1.05，或直接用两张帧交叉淡化，避免"静止挂 4 秒"。

### 02 摘要卡

已采：`video/shots/probe-collapsed.png`（收起侧栏后的整页）。

```bash
node video/script/capture.mjs video/shots/02-summary.png --target=<前缀> --wait=400
```

### 03 / 04 运行记录

已采：`video/shots/probe-history.png`（展开态，10 行统计 + 每阶段费用）。

```bash
node video/script/capture.mjs video/shots/03-history.png \
  --target=<前缀> --eval="document.querySelector('details.pp-history').open = true" --wait=700
```

- 03 取上半部分（扫描 / 预处理两行）放大到满屏宽；
- 04 取「网格粗筛」行：`错过 11 · 入选 11 · 落选 0 · 完成 1.1 秒`，这一行就是卖点，务必看清数字。

### 05 组对比

```bash
node video/script/capture.mjs video/shots/05-group.png --target=<前缀> \
  --eval="document.querySelector('.pp-tile').click(); setTimeout(()=>document.dispatchEvent(new KeyboardEvent('keydown',{key:'g',bubbles:true})),600)" \
  --wait=1800
```

（同组只有 3 张插画，组对比页是 6 张/页，画面会偏空——需要演示库补足连拍组。）

### 06 单图

```bash
node video/script/capture.mjs video/shots/06-single.png --target=<前缀> \
  --eval="document.querySelector('.pp-tile').click()" --wait=1500
node video/script/capture.mjs video/shots/06-single-bottom.png --target=<前缀> \
  --scroll=900 --wait=500
```

单图页比一屏高，**必须两帧**（顶部评分 / 底部理由与建议），在剪辑里用滚动或叠化接。

### 07 图墙多选

选中两三张后批量条会出现，采集选中态即可（不要真的改判，演示库要保持状态）：

```bash
node video/script/capture.mjs video/shots/07-select.png --target=<前缀> \
  --eval="['.pp-tile','.pp-tile','.pp-tile'].forEach((s,i)=>setTimeout(()=>document.querySelectorAll(s)[i]?.click(),i*150))" \
  --wait=1200
```

### 08 导出

点「导出」后弹窗默认目标目录可能是个人路径，**必须改成中性目录**（如 `/tmp/pp-export-demo`）再 dry-run，顺便验证不会写入源目录。

```bash
node video/script/capture.mjs video/shots/08-export.png --target=<前缀> \
  --eval="[...document.querySelectorAll('button.pp-button')].find(b=>b.innerText.trim()==='导出').click()" --wait=1200
```

### 09 设置抽屉

```bash
node video/script/capture.mjs video/shots/09-settings.png --target=<前缀> \
  --eval="[...document.querySelectorAll('button.pp-button')].find(b=>b.innerText.trim()==='设置').click()" --wait=900
```

抽屉里滚到「预算 / 并发 / 阶段间暂停」再补一帧。

### 10 侧栏 + 片尾

已采：`video/shots/probe-collapsed.png` 的左侧图标栏（收起态，只露图标，不含任何会话名）。

⚠️ **不要用展开态**：展开的侧栏会露出真实工作区名（`下载制作电子书`、`inkstone`、`AutoX`…）和账户余额，不能上公开视频。

## 字幕

每镜一句，与配音同文但断行更短（≤ 14 汉字/行，最多两行）。定稿后写入 `video/script/vo.json` 的同一段文本，避免两处漂移。

## 演示项目（已建）

| 项 | 值 |
| --- | --- |
| 名称 | `艺术馆选片 · 演示`（id `0c3tc2rnYpZPxYy4rU2U2`） |
| 来源 | `/tmp/pp-demo-src`（中性路径，135 张，1.8 GB） |
| 素材来源 | 真实项目 `20261114 保利美高梅艺术馆` + `20261113 花海长廊、横琴艺术馆`，按场景标签剔除 `portrait`/`street`，再人工过图删掉含人物的画面（含兵马俑、佛像等人物雕像），共剔除 24 张 |
| 已跑 | 扫描 135 → 预处理 133 ok / 2 模糊过滤 / 10 组，¥0.00 |
| 待跑 | 网格粗筛 → 组内排序 → 单张精评（**要真实模型调用，待批准**） |

采集时注意：**页面刷新后侧栏会重新展开**，每次重开都要先点收起，否则截图里会带出真实工作区名。

## 阻断项（需要拍板）

1. ~~演示库规模对不上~~ ✅ 已解决：新建真实素材演示项目（见上表），不再有「合成 3000 / 12 张」的矛盾。剩余只差把 AI 三段跑完。
2. ~~侧栏隐私~~ ✅ 已定：只用收起态（图标栏）。
3. ~~网格拼图不在界面里~~ ✅ 已定：用这个演示项目跑出来的 `grids/*.jpg`（4×4、1280×960，单元格 320×240 写死在 `plugin/src/host/grid.js`），在 1920 画布上按 1:1 居中合成，不放大。s04 的界面帧同时拍「运行记录·网格粗筛」行做对照。

## 已采素材（3840×2160，侧栏收起）

| 文件 | 对应镜 | 内容 |
| --- | --- | --- |
| `01-wall.png` | 01 / 07 | 图墙满屏（91 张，分数 + 场景标签） |
| `01-wall-scroll.png` | 01 | 滚动后一屏 |
| `02-summary.png` | 02 | 项目摘要：91 已评分 / 42 保留 / 49 待定 / 42 弃用 / ¥0.10 |
| `03-history.png` | 03 | 运行记录展开（扫描 135、预处理分组 10） |
| `04-grid.png` | 04 | 真实 4×4 拼图（`grids/*.jpg` 1:1 合成进 1920 画布，A1–D4 编号） |
| `05-group.png` | 05 | 连拍组对比（2 张，6.8 分，确认本组） |
| `06-single.png` / `06-single-bottom.png` | 06 | 单图：六维评分 / 理由与修图建议 |
| `08-export.png` | 08 | 导出弹窗 dry-run：保留 42 · 待定 49 · 1218.8 MB · 同盘可硬链接 |
| `09-settings.png` | 09 | 设置抽屉（预算 / 阈值 / 分组参数） |
| `probe-collapsed.png` | 10 | 收起态图标栏（侧栏镜） |

反例（不可用于成片）：`probe-detail-full.png`、`probe-list.png` —— 侧栏展开或项目列表，会露出真实工作区名与个人路径。

建演示库的临时脚本 `_sheets.mjs` / `_select.mjs` 也在这里（含个人项目名，shots/ 已忽略，勿提交）。
