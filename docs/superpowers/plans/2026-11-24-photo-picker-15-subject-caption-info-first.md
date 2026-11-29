# Plan 15：精评 subject/caption 与信息优先

状态：已实现，已随 0.8.0 发布（2026-11-24）

## 目标

- 单图精评在现有 scenes/score/reason 之外返回开放词汇的 `subject` 和事实性 `caption`
- 不改变 scenes 固定枚举
- 单图右栏「信息」置首并默认显示
- 旧项目库自动补列，旧 assessment 原样保留

## 实现

- Prompt `PROMPT_VERSION = v8`
  - `subject`：最具体的短主体名称，建议不超过 30 个汉字
  - `caption`：一句事实性画面描述，建议不超过 100 个汉字；不推断人物身份、地点或事件背景
- `parse.js` 兼容 `subject`/`主体`/`主要主体` 和 `caption`/`描述`/`画面描述`/`图片描述`
  - subject 截断 60 字符，caption 截断 200 字符
  - 缺失字段返回 null，不使整次评分失败
- `db.js`
  - `assessments` 新增 `subject` / `caption`
  - `ensureAssessmentTextColumns()` 为旧库补列
- `pipeline.js` 单图评分写入两个字段
- `review.js` 单图详情和复核列表返回两个字段
- 客户端信息组展示「主体」「画面描述」，与「理由」分开
- 单图工具组顺序改为「信息 / 基础 / 曲线 / 预设」，打开单图和切换照片默认显示信息；进入裁剪仍切到基础

## 兼容性

- 旧 v7 assessment 保留；重新精评才写入 v8 结果
- 批量评分因 prompt version 升级可能重新评分并计费
- 人工判定优先级不变
- 本阶段不做人工编辑 subject/caption，也不把字段加入导出 manifest

## 验证

- `npm test`：162/162
- `npm run typecheck`
- `npm run build:client`
- `npm run check:ui`
- `npm run verify`
