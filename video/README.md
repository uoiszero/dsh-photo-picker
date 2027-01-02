# 视频工作目录

本项目介绍短视频的工作区。**只提交文本（分镜、朗读稿、字幕），音频、截图录屏与成片一律不入库**
（见根目录 `.gitignore` 里的 `video/audio/`、`video/shots/`、`video/out/`）。

## 目录

| 路径 | 放什么 | 是否入库 |
| --- | --- | --- |
| `script/` | 分镜表、可朗读稿、字幕文本 | 提交 |
| `audio/` | DeepSeek TTS 输出（wav / mp3） | 忽略 |
| `shots/` | 截图与录屏（DPR=2） | 忽略 |
| `out/` | ffmpeg 成片、封面帧 | 忽略 |

## 已有素材

同一句测试文本（`script/sample-line.txt`）的两个音色，用来选音色：

| 文件 | 音色 | 时长 | 格式 |
| --- | --- | --- | --- |
| `audio/sample-01-stella.*` | `stella` 女声（默认） | 16.00 s | 24 kHz / 单声道 / pcm_s16le |
| `audio/sample-01-tide.*` | `tide` 男声 | 15.28 s | 同上 |

`.wav` 是 TTS 原始输出，`.mp3` 只为方便播放。

## 合成一条配音

```bash
export DEEPSEEK_API_KEY=...          # platform.deepseek.com/api_keys
jq -Rs --arg v stella '{text: ., voice_id: $v, format: "wav"}' < script/<shot>.txt \
  | curl -sS https://api.deepseek.com/v1/tools/tts \
      -H "Authorization: Bearer $DEEPSEEK_API_KEY" \
      -H "Content-Type: application/json" -d @- \
      --output audio/<shot>.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 audio/<shot>.wav
```

`video_id` 只有 `stella` / `tide`；`format` 可选 `wav`（默认，带 RIFF 头）或 `pcm`（裸 24 kHz/16-bit/单声道）。

## 分段配音（推荐流程）

一句一段，出了念糊的段单独重录，再拼回去。工具是 `script/tts.mjs`：

```bash
export DEEPSEEK_API_KEY=...

node video/script/tts.mjs synth    --manifest=video/script/vo.json   # 只补缺失/改过文案的段
node video/script/tts.mjs check    --manifest=video/script/vo.json   # ASR 回读，粗筛念错的段
node video/script/tts.mjs redo s07                                   # 同一句再录一版（take2）
node video/script/tts.mjs pick s07 1                                 # 不满意就切回 take1
node video/script/tts.mjs assemble --gap=200                         # → audio/vo.wav + audio/timeline.tsv
node video/script/tts.mjs list                                       # 看每段 take 与时长
```

- manifest（`script/vo.json`）只有 `voice` / `gapMs` / `segments[{id,text}]`，**文案是唯一事实来源**；音频与 take 记录落在 `video/audio/seg/`（已忽略）。
- `synth` 会对比 manifest 里的文本：改过文案的段会自动补一版新 take；`--force` 全量重录。
- `assemble` 输出 `audio/timeline.tsv`（id / 起点 / 时长 / 文本），后面截图卡点直接读它。
- 示例成品：`script/vo-demo.json` → `audio/vo-demo.mp3`（4 段、4 次留白、11.76 s）。

`check` 的坑：ASR 只给文本，同音字（会话/绘画、一镜/一静、十个字/10 个字）会被判成错，
所以低于 90% 的段**先听再决定**是否 `redo`；它主要用来抓英文、数字、符号被念糊那种硬伤。

## 截图采集

`script/capture.mjs` 走 Chrome DevTools Protocol 直接抓 PNG（不经 MCP 重编码），默认 1920×1080 CSS @DPR 2 → **3840×2160**，与 1080p 成片同比例、零裁切。

```bash
node video/script/capture.mjs x --list                       # 看可用的标签页与 targetId
node video/script/capture.mjs video/shots/02-summary.png --target=<前缀>
node video/script/capture.mjs video/shots/03-history.png --target=<前缀> \
  --eval="document.querySelector('details.pp-history').open = true" --wait=700
```

- `--eval` 可以在截图前点按钮 / 展开折叠区 / 切状态（值里允许出现 `=>`）。
- `--scroll=<px>` 先滚动再截；`--wait=<ms>` 等动画落定。
- 目标标签页记在 `video/shots/.target.json`，`--new` 可另开一个。
- 前提：Chrome 已通过 `chrome://inspect/#remote-debugging` 打开远程调试（与 chrome-devtools-mcp 共用端口）。

分镜与逐镜采集步骤见 [script/storyboard.md](script/storyboard.md)。

## 出片

```bash
node video/script/build.mjs                       # → video/out/cut-01.mp4
node video/script/build.mjs --out=out/cut-02.mp4 --crf=18
```

- 镜头表（用哪张图、推拉范围、是否提亮）写在 `script/build.mjs` 的 `SHOTS` 里；某个镜头可以是**真录屏片段**
  （`clip: 'clip-scroll.mp4'`，放在 `shots/` 下，build 会 scale/crop 到 1920×1080 并循环到镜头时长）；
  字幕文本在 `script/subtitles.json`；时间轴取自 `audio/timeline.tsv`（改了配音稿重跑 `assemble` 即可同步）。
- 字幕用 sharp 把 SVG 文本渲染成 PNG，再 `overlay` 到画面上——因为本机 ffmpeg 没有 `drawtext`/`subtitles`。
- 输出 1920×1080 / 30 fps / H.264 + AAC，音频从 24 kHz 重采样到 48 kHz。
- **BGM**：当前选的是 Pixabay `Minimal Piano`（leberch，ID 595689），复制成 `video/audio/bgm.mp3`，
  用 `--bgm-gain=0.21`；证书 `video/audio/bgm/small-drama-minimal-piano-595689-license.txt` 留在本地（音频目录已忽略，证书不入库）。
  换成别的曲子时：下载后把对应 `<ID>-license.txt` 一并放好，再调 `--bgm-gain`。
- **BGM** 也可以把任意音频丢进 `video/audio/` 并命名 `bgm.mp3`（或 wav/m4a/ogg/aac/flac），
  `build.mjs` 会自动混入：人声保持原音量，BGM 降到 `--bgm-gain`（默认 0.16）、循环到片长、
  最后 1.2 秒淡出。也可以用 `--bgm=path/to/xxx.mp3` 显式指定。没有 BGM 时走原来的纯人声路径。
- 转场用 per-clip `fade`（默认 0.12s，向 `#F7F6F3` 淡出再淡入），**不改变总时长**，所以配音不会错位；
  `--fade=0` 可关掉。
- 片尾卡由 `build.mjs` 用 sharp 现渲染（`shots/endcard.png`，图标 + 名称 + 版本 + 仓库地址），
  它作为 s10 的第二帧、`sub:false` 不叠字幕。

## 已经验证的约束

- **没有语速、没有 SSML、没有停顿参数**：节奏只能靠一镜一句拆文件 + 文案长短 + 拼接静音；最多 `atempo` ±10%。
- **计费按字符**，汉字算 2 个：60 秒成片约 ¥0.1；单请求上限 1 万计费字符 / 64 KiB / 30 分钟音频。
- **朗读稿必须"可朗读"**：不写代码、路径、下划线和 `=`；数字写汉字（`10 字` 会听成"识字"）；英文名单独成句。实测 `export DEEPSEEK_API_KEY=...` 在 `stella`/`tide` 下都被念糊。
- **wav 是 24 kHz 单声道**，进成片前重采样到 48 kHz。
- **本机 ffmpeg 没有 `drawtext` / `subtitles`**（无 libass、无 freetype）：字幕要么装全量 ffmpeg，要么用 sharp + SVG 预渲染成 PNG 再 `overlay`。
- **截图要 DPR=2 重拍**：`plugin/assets/screenshots/` 现有图是 1400px 宽（DPR=1），1080p 里推拉 1.5× 就发虚。
- **提交进仓库**的素材不得包含真实照片、个人路径、账号信息（`video/audio/`、`video/shots/`、`video/out/` 全部 gitignore，所以只在本地用的截图与成片不受此限）；
  成片里可以出现作者自有照片，但要剔除含人物/人脸的画面，并确保界面截图不露出个人目录。

## 待定

- 画幅与总时长（横屏 1920×1080 / 竖屏 1080×1920；60 s / 90 s）。
- 演示库规模：`~/Pictures/PhotoPicker/截图样本-合成-3000` 实际只有 12 张照片，与项目名不符，需要扩容或改名。
- 是否写 `scripts/build-video.mjs`，让"改文案 → 自动重出片"。
