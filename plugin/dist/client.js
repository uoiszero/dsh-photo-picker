window.__ModuleLoader__.load({
  id: 'dsh-photo-picker',
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// plugin/src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react = __toESM(require("react"), 1);

// plugin/src/client/locales.js
var zh = {
  title: "\u7167\u7247\u5DE5\u4F5C\u53F0",
  subtitle: "\u9009\u62E9\u672C\u673A\u7167\u7247\u6587\u4EF6\u5939\uFF0C\u626B\u63CF\u5E76\u505A\u672C\u5730\u9884\u5904\u7406\uFF08\u53BB\u91CD / \u6280\u672F\u8FC7\u6EE4 / \u5206\u7EC4\uFF09\u3002",
  newProject: "\u65B0\u5EFA\u9879\u76EE",
  sourceType: "\u7167\u7247\u6E90",
  sourceLocal: "\u672C\u673A\u76EE\u5F55",
  sourceSmb: "SMB \u7F51\u7EDC\u5171\u4EAB",
  smbUnavailable: "\u6682\u4E0D\u53EF\u7528",
  smbUrl: "SMB \u5730\u5740",
  smbConnect: "\u8FDE\u63A5 SMB",
  smbConnecting: "\u6B63\u5728\u7B49\u5F85\u7CFB\u7EDF\u767B\u5F55/\u6302\u8F7D\u2026",
  smbConnected: "\u5DF2\u6302\u8F7D",
  smbHint: "\u4F8B\u5982 smb://192.168.12.199/yueao\uFF1B\u5BC6\u7801\u7531\u7CFB\u7EDF\u94A5\u5319\u4E32\u4FDD\u5B58\uFF0C\u63D2\u4EF6\u4E0D\u4FDD\u5B58\u3002",
  networkOffline: "\u7F51\u7EDC\u6E90\u5DF2\u65AD\u5F00",
  folder: "\u7167\u7247\u6587\u4EF6\u5939",
  choose: "\u7528\u7CFB\u7EDF\u5BF9\u8BDD\u6846\u9009\u62E9",
  choosingFolder: "\u6B63\u5728\u9009\u62E9\u2026",
  browse: "\u6D4F\u89C8",
  name: "\u9879\u76EE\u540D",
  theme: "\u9898\u6750",
  budget: "\u9884\u7B97\uFF08\u5143\uFF09",
  create: "\u521B\u5EFA\u9879\u76EE",
  creating: "\u521B\u5EFA\u4E2D\u2026",
  projectList: "\u9879\u76EE",
  projects: "\u9879\u76EE",
  back: "\u8FD4\u56DE\u9879\u76EE\u5217\u8868",
  scan: "\u5F00\u59CB\u626B\u63CF",
  preprocess: "\u5F00\u59CB\u9884\u5904\u7406",
  running: "\u8FD0\u884C\u4E2D",
  empty: "\u8FD8\u6CA1\u6709\u9879\u76EE\u3002\u5148\u9009\u62E9\u7167\u7247\u6587\u4EF6\u5939\uFF0C\u5EFA\u4E00\u4E2A\u9879\u76EE\u3002",
  noPhotos: "\u8FD8\u6CA1\u6709\u7F29\u7565\u56FE\u3002\u5148\u300C\u5F00\u59CB\u626B\u63CF\u300D\uFF0C\u518D\u300C\u5F00\u59CB\u9884\u5904\u7406\u300D\u3002",
  loading: "\u52A0\u8F7D\u4E2D\u2026",
  loadMore: "\u7EE7\u7EED\u6EDA\u52A8\u52A0\u8F7D\u66F4\u591A",
  retry: "\u91CD\u8BD5",
  errorTitle: "\u51FA\u9519\u4E86",
  themeMixed: "\u6DF7\u5408",
  themePortrait: "\u4EBA\u50CF",
  themeLandscape: "\u98CE\u5149",
  themeEvent: "\u6D3B\u52A8",
  scenePortrait: "\u4EBA\u50CF",
  sceneLandscape: "\u98CE\u5149",
  sceneArchitecture: "\u5EFA\u7B51",
  sceneStreet: "\u8857\u62CD",
  sceneEvent: "\u6D3B\u52A8",
  sceneFlower: "\u82B1/\u690D\u7269",
  sceneWildlife: "\u52A8\u7269",
  sceneSculpture: "\u96D5\u5851/\u5C55\u54C1",
  sceneOther: "\u5176\u4ED6",
  editScenes: "\u7F16\u8F91\u573A\u666F",
  deleteProject: "\u5220\u9664",
  deleteProjectConfirm: "\u786E\u5B9A\u5220\u9664\u9879\u76EE\u201C{name}\u201D\u5417\uFF1F\u5C06\u5220\u9664\u672C\u5730\u5DE5\u4F5C\u533A\u3001\u6570\u636E\u5E93\u548C\u7F29\u7565\u56FE\uFF0C\u6E90\u7167\u7247\u4E0D\u4F1A\u88AB\u5220\u9664\u3002",
  primaryScene: "\u4E3B\u573A\u666F",
  primarySceneEmpty: "\u5148\u52FE\u9009\u81F3\u5C11\u4E00\u4E2A\u573A\u666F\u3002",
  sceneEditHint: "\u52FE\u9009 1\u20133 \u4E2A\u573A\u666F\uFF0C\u4E3B\u573A\u666F\u51B3\u5B9A\u8BC4\u5206\u91CD\u70B9\uFF1B\u4E0D\u52FE\u9009\u4EFB\u4F55\u573A\u666F\u4F1A\u6062\u590D AI \u6807\u7B7E\u3002",
  sceneSourceHuman: "\u5F53\u524D\u4F7F\u7528\u4EBA\u5DE5\u573A\u666F\u6807\u7B7E",
  sceneSourceAi: "\u5F53\u524D\u4F7F\u7528 AI \u573A\u666F\u6807\u7B7E",
  resetScenes: "\u6062\u590D AI \u6807\u7B7E",
  cancel: "\u53D6\u6D88",
  statusCreated: "\u65B0\u5EFA",
  statusScanned: "\u5DF2\u626B\u63CF",
  statusPreprocessed: "\u5DF2\u9884\u5904\u7406",
  statusGridded: "\u5DF2\u7C97\u7B5B",
  statusScored: "\u5DF2\u8BC4\u5206",
  statusPaused: "\u5DF2\u6682\u505C",
  statusFailed: "\u5931\u8D25",
  stageScan: "\u626B\u63CF",
  stagePreprocess: "\u9884\u5904\u7406",
  stageGrid: "\u7F51\u683C\u7C97\u7B5B",
  stageRank: "\u7EC4\u5185\u6392\u5E8F",
  stageScore: "\u5355\u5F20\u7CBE\u8BC4",
  pause: "\u6682\u505C",
  spent: "\u5DF2\u82B1\u8D39",
  checkpoint: "\u68C0\u67E5\u70B9",
  aiDisabled: "\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\u56FE\u7247\u8F93\u5165\uFF0CAI \u9636\u6BB5\u5DF2\u7981\u7528\u3002",
  review: "\u590D\u6838",
  sortLabel: "\u6392\u5E8F",
  sceneFilter: "\u573A\u666F",
  clearFilters: "\u6E05\u9664\u7B5B\u9009",
  filterAll: "\u5168\u90E8",
  filterKeep: "\u4FDD\u7559",
  filterMaybe: "\u5F85\u5B9A",
  filterReject: "\u5F03\u7528",
  sortScore: "\u6309\u5206\u6570\uFF08\u9AD8\u2192\u4F4E\uFF09",
  sortScoreAsc: "\u6309\u5206\u6570\uFF08\u4F4E\u2192\u9AD8\uFF09",
  sortTaken: "\u6309\u62CD\u6444\u65F6\u95F4",
  sortPath: "\u6309\u8DEF\u5F84",
  sortGroup: "\u6309\u5206\u7EC4",
  autoRun: "\u81EA\u52A8\u8DD1\uFF08\u626B\u63CF\u2192\u7CBE\u8BC4\uFF09",
  singleStep: "\u5355\u6B65\u8FD0\u884C",
  autoDoneToast: "\u81EA\u52A8\u8DD1\u5B8C\u6210\uFF1A{stages}",
  autoPausedToast: "\u81EA\u52A8\u8DD1\u5DF2\u6682\u505C\uFF1A\u5DF2\u5B8C\u6210 {stages}\uFF0C\u4E0B\u4E00\u9636\u6BB5 {next}",
  autoFailedToast: "\u81EA\u52A8\u8DD1\u5931\u8D25\uFF1A{error}",
  pipelineDone: "\u81EA\u52A8\u8DD1\u5B8C\u6210",
  pipelinePaused: "\u81EA\u52A8\u8DD1\u5DF2\u6682\u505C",
  pipelineFailed: "\u81EA\u52A8\u8DD1\u5931\u8D25",
  revealInFinder: "\u5728 Finder \u4E2D\u663E\u793A",
  selectedCount: "\u5DF2\u9009",
  undoAction: "\u64A4\u9500",
  export: "\u5BFC\u51FA",
  projectsTab: "\u9879\u76EE",
  allPhotosTab: "\u5168\u90E8\u7167\u7247",
  allProjects: "\u5168\u90E8\u9879\u76EE",
  selectedProjects: "\u5DF2\u9009 {n} \u4E2A\u9879\u76EE",
  verdictLabel: "\u5224\u5B9A",
  sortProject: "\u6309\u9879\u76EE",
  exportFiltered: "\u5BFC\u51FA\u7B5B\u9009\u7ED3\u679C",
  exportSelected: "\u5BFC\u51FA\u9009\u4E2D {n} \u5F20",
  globalExportTitle: "\u8DE8\u9879\u76EE\u5BFC\u51FA",
  exportScopeSelected: "\u5C06\u5BFC\u51FA\u9009\u4E2D\u7684 {n} \u5F20\u7167\u7247\u3002",
  exportScopeFiltered: "\u672A\u52FE\u9009\u7167\u7247\uFF1B\u5C06\u5BFC\u51FA\u5F53\u524D\u7B5B\u9009\u7ED3\u679C\u3002",
  exportLayout: "\u76EE\u5F55\u7ED3\u6784",
  exportLayoutProject: "\u6309\u9879\u76EE\u5206\u76EE\u5F55",
  exportLayoutFlat: "\u5E73\u94FA",
  globalWallEmpty: "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u7167\u7247\uFF1B\u8C03\u6574\u9879\u76EE\u3001\u573A\u666F\u6216\u5224\u5B9A\u7B5B\u9009\u3002",
  selectLoaded: "\u5168\u9009\u5F53\u524D",
  applyEdits: "\u5E94\u7528\u4FEE\u56FE\u5EFA\u8BAE",
  exportTitle: "\u5BFC\u51FA\u7167\u7247",
  exportDest: "\u76EE\u6807\u76EE\u5F55",
  exportChoose: "\u9009\u62E9\u76EE\u5F55",
  exportBuckets: "\u5206\u6876",
  exportMode: "\u65B9\u5F0F",
  exportHardlink: "\u786C\u94FE\u63A5",
  exportCopy: "\u590D\u5236",
  exportPreview: "\u9884\u89C8\u6C47\u603B",
  exportRun: "\u6267\u884C\u5BFC\u51FA",
  exportResult: "\u5DF2\u5BFC\u51FA",
  exportInProgress: "\u6B63\u5728\u5BFC\u51FA\u2026",
  exportDoneToast: "\u5BFC\u51FA\u5B8C\u6210\uFF1A{count} \u5F20",
  exportConflict: "\u51B2\u7A81",
  exportSkipped: "\u5DF2\u5B58\u5728",
  exportSameVolume: "\u540C\u76D8\uFF0C\u53EF\u7528\u786C\u94FE\u63A5",
  exportCrossVolume: "\u8DE8\u76D8\uFF0C\u5C06\u56DE\u9000\u590D\u5236",
  manifest: "manifest",
  dimensionComposition: "\u6784\u56FE",
  dimensionLight: "\u5149\u5F71",
  dimensionColor: "\u8272\u5F69",
  dimensionTechnique: "\u6280\u672F",
  dimensionPostPotential: "\u540E\u671F\u6F5C\u529B",
  dimensionMoment: "\u77AC\u95F4",
  postProcessing: "\u540E\u671F\u5EFA\u8BAE",
  postCropLeft: "\u88C1\u5DE6\u8FB9",
  postCropRight: "\u88C1\u53F3\u8FB9",
  postCropTop: "\u88C1\u4E0A\u8FB9",
  postCropBottom: "\u88C1\u4E0B\u8FB9",
  postCrop: "\u88C1\u526A",
  postExposure: "\u66DD\u5149",
  postContrast: "\u5BF9\u6BD4\u5EA6",
  postSaturation: "\u9971\u548C\u5EA6",
  postSharpen: "\u9510\u5316",
  postRotate: "\u65CB\u8F6C",
  postStraighten: "\u6821\u6B63\u6C34\u5E73",
  postWhiteBalance: "\u767D\u5E73\u8861",
  postWarm: "\u504F\u6696",
  postCool: "\u504F\u51B7",
  postShadowLift: "\u63D0\u4EAE\u9634\u5F71",
  postHighlightRecover: "\u6062\u590D\u9AD8\u5149",
  postDenoise: "\u964D\u566A",
  editRecipe: "\u4FEE\u56FE\u5EFA\u8BAE",
  editNoRecipe: "\u8FD9\u5F20\u7167\u7247\u6CA1\u6709\u7ED3\u6784\u5316\u4FEE\u56FE\u5EFA\u8BAE\uFF1B\u53EF\u4EE5\u624B\u52A8\u8C03\u6574\u6216\u91CD\u8DD1\u5355\u5F20\u7CBE\u8BC4\u3002",
  editRecipeAi: "AI \u5EFA\u8BAE",
  editRecipeHuman: "\u6211\u7684\u8C03\u6574",
  editRecipeReset: "\u6062\u590D AI \u5EFA\u8BAE",
  editRecipeSave: "\u4FDD\u5B58",
  aiScore: "AI \u7CBE\u8BC4",
  aiRescore: "\u91CD\u65B0\u7CBE\u8BC4",
  aiScoring: "\u7CBE\u8BC4\u4E2D\u2026",
  scoreDone: "\u7CBE\u8BC4\u5B8C\u6210\uFF1A{score} \xB7 {verdict}",
  scoreFailed: "\u7CBE\u8BC4\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u9519\u8BEF\u4FE1\u606F",
  scoreSaveFirst: "\u8BF7\u5148\u4FDD\u5B58\u5F53\u524D\u4FEE\u56FE\uFF0C\u518D\u8FDB\u884C\u7CBE\u8BC4",
  editTools: "\u4FEE\u56FE\u5DE5\u5177",
  editToolBasic: "\u57FA\u7840",
  editToolCurves: "\u66F2\u7EBF",
  editToolPresets: "\u9884\u8BBE",
  editToolInfo: "\u4FE1\u606F",
  editPresetsHint: "\u4ECE\u300C\u5168\u90E8\u7167\u7247\u300D\u6216\u9879\u76EE\u7167\u7247\u5899\u9009 1\u20135 \u5F20\u6837\u7247\uFF0C\u53EF\u63D0\u53D6\u81EA\u5B9A\u4E49\u98CE\u683C\u6A21\u677F\u3002",
  curveTitle: "\u66F2\u7EBF",
  curveHint: "\u62D6\u52A8\u63A7\u5236\u70B9\uFF1B\u70B9\u51FB\u7A7A\u767D\u52A0\u70B9\uFF0C\u53CC\u51FB\u5220\u70B9",
  curveChannels: "\u66F2\u7EBF\u901A\u9053",
  curveMaster: "RGB",
  curveLuma: "\u4EAE\u5EA6",
  curveRed: "\u7EA2",
  curveGreen: "\u7EFF",
  curveBlue: "\u84DD",
  curveGraphLabel: "\u66F2\u7EBF\u7F16\u8F91\u5668",
  curveResetChannel: "\u91CD\u7F6E\u901A\u9053",
  curveResetAll: "\u5168\u90E8\u91CD\u7F6E",
  curveEditHint: "RGB \u4E3A\u4E3B\u66F2\u7EBF\uFF0C\u7EA2/\u7EFF/\u84DD\u5206\u522B\u4FEE\u6B63\u901A\u9053\uFF0C\u4EAE\u5EA6\u4FDD\u7559\u8272\u76F8\u8C03\u6574\u660E\u6697\u3002",
  curveBuiltinPresets: "\u5185\u7F6E\u66F2\u7EBF",
  curveMyPresets: "\u6211\u7684\u98CE\u683C\u6A21\u677F",
  curvePresetSoftContrast: "\u67D4\u548C\u5BF9\u6BD4",
  curvePresetSoftContrastHint: "\u8F7B\u5FAE S \u66F2\u7EBF\uFF0C\u4FDD\u7559\u6697\u90E8\u548C\u9AD8\u5149\u7EC6\u8282",
  curvePresetStrongContrast: "\u5F3A\u5BF9\u6BD4",
  curvePresetStrongContrastHint: "\u66F4\u660E\u663E\u7684\u660E\u6697\u5206\u79BB",
  curvePresetShadowLift: "\u63D0\u4EAE\u9634\u5F71",
  curvePresetShadowLiftHint: "\u6253\u5F00\u6697\u90E8\uFF0C\u9002\u5408\u9006\u5149\u6216\u4F4E\u8C03\u7167\u7247",
  curvePresetHighlightRolloff: "\u538B\u6697\u9AD8\u5149",
  curvePresetHighlightRolloffHint: "\u67D4\u5316\u9AD8\u5149\u8FC7\u6E21",
  curvePresetMatteFade: "\u54D1\u5149\u892A\u8272",
  curvePresetMatteFadeHint: "\u4F4E\u9ED1\u4F4D\u3001\u4F4E\u767D\u4F4D\u7684\u80F6\u7247\u611F",
  curvePresetWarmFilm: "\u6696\u8272\u80F6\u7247",
  curvePresetWarmFilmHint: "\u6696\u9AD8\u5149/\u6696\u4E2D\u95F4\u8C03\uFF0C\u8F7B\u5FAE\u51B7\u9634\u5F71",
  curvePresetCoolCinema: "\u51B7\u9752\u7535\u5F71",
  curvePresetCoolCinemaHint: "\u51B7\u9634\u5F71\u4E0E\u9752\u84DD\u8272\u8C03",
  styleExtractAction: "\u63D0\u53D6\u98CE\u683C",
  styleExtractTitle: "\u4ECE\u6837\u7247\u63D0\u53D6\u98CE\u683C",
  styleSampleCount: "\u5DF2\u9009 {n} \u5F20\u6837\u7247",
  styleName: "\u6A21\u677F\u540D",
  styleNameHint: "\u7559\u7A7A\u5219\u4F7F\u7528 AI \u5EFA\u8BAE\u7684\u540D\u79F0",
  styleNameAiPlaceholder: "AI \u81EA\u52A8\u547D\u540D",
  styleUseAi: "\u8BA9 AI \u5206\u6790\u6837\u7247",
  styleAiHint: "\u4F1A\u628A 1\u20135 \u5F20\u6837\u7247\u62FC\u6210\u4E00\u5F20\u8054\u7CFB\u8868\u53D1\u9001\u7ED9\u5F53\u524D\u9879\u76EE\u7684\u56FE\u7247\u6A21\u578B\uFF1B\u53EA\u63D0\u53D6\u4E00\u6B21\u3002",
  styleLocalHint: "\u4E0D\u8C03\u7528\u6A21\u578B\uFF0C\u53EA\u4F7F\u7528\u672C\u5730\u4EAE\u5EA6\u4E0E RGB \u7EDF\u8BA1\u3002",
  styleExtracting: "\u63D0\u53D6\u4E2D\u2026",
  styleExtracted: "\u5DF2\u4FDD\u5B58\u98CE\u683C\u6A21\u677F\u201C{name}\u201D",
  styleSourceAi: "AI \u5206\u6790",
  styleSourceLocal: "\u672C\u5730\u7EDF\u8BA1",
  deleteTemplate: "\u5220\u9664",
  editRecipeCropReadonly: "\u88C1\u526A",
  cropEdit: "\u88C1\u526A\u56FE\u7247",
  cropTitle: "\u88C1\u526A",
  cropHint: "\u62D6\u52A8\u8FB9\u6846\u88C1\u526A\uFF0C\u62D6\u52A8\u65F6\u663E\u793A\u4E95\u5B57\u683C",
  cropOriginal: "\u539F\u56FE",
  cropArea: "\u88C1\u526A\u533A\u57DF",
  cropHandleNw: "\u8C03\u6574\u5DE6\u4E0A\u89D2",
  cropHandleN: "\u8C03\u6574\u4E0A\u8FB9",
  cropHandleNe: "\u8C03\u6574\u53F3\u4E0A\u89D2",
  cropHandleE: "\u8C03\u6574\u53F3\u8FB9",
  cropHandleSe: "\u8C03\u6574\u53F3\u4E0B\u89D2",
  cropHandleS: "\u8C03\u6574\u4E0B\u8FB9",
  cropHandleSw: "\u8C03\u6574\u5DE6\u4E0B\u89D2",
  cropHandleW: "\u8C03\u6574\u5DE6\u8FB9",
  cropFree: "\u81EA\u7531",
  cropSwap: "\u5207\u6362\u957F\u77ED\u8FB9",
  cropReset: "\u91CD\u7F6E\u88C1\u526A",
  cropCancel: "\u53D6\u6D88\u88C1\u526A",
  cropFinish: "\u4FDD\u5B58\u5E76\u5B8C\u6210",
  editBefore: "\u539F\u56FE",
  editAfter: "\u4FEE\u56FE",
  editToggleHint: "\u70B9\u51FB\u5207\u6362\u539F\u56FE/\u4FEE\u56FE",
  gridGuide: "\u4E5D\u5BAB\u683C",
  crossGuide: "\u5341\u5B57\u7EBF",
  editCrop: "\u88C1\u526A",
  editCropKeep: "\u4FDD\u7559",
  editCropLeft: "\u5DE6",
  editCropTop: "\u4E0A",
  editCropNone: "\u672A\u88C1\u5207",
  editRotate: "\u6821\u6B63",
  editExposure: "\u66DD\u5149",
  editContrast: "\u5BF9\u6BD4",
  editSaturation: "\u9971\u548C",
  editSharpen: "\u9510\u5316",
  editExport: "\u5E94\u7528\u4FEE\u56FE\u5EFA\u8BAE\uFF08\u8F93\u51FA JPEG \u526F\u672C\uFF09",
  editExportHint: "\u5E94\u7528\u4FEE\u56FE\u65F6\u5F3A\u5236\u590D\u5236\uFF0C\u6E90\u6587\u4EF6\u4E0D\u4F1A\u4FEE\u6539\uFF1B\u6CA1\u6709\u914D\u65B9\u7684\u7167\u7247\u4FDD\u6301\u539F\u6837\u590D\u5236\u3002",
  subject: "\u4E3B\u4F53",
  caption: "\u753B\u9762\u63CF\u8FF0",
  reason: "\u7406\u7531",
  scoreLabel: "\u5206\u6570",
  backToWall: "\u8FD4\u56DE\u56FE\u5899",
  keep: "\u4FDD\u7559 (P)",
  maybe: "\u5F85\u5B9A (M)",
  reject: "\u5F03\u7528 (X)",
  keyboardHint: "J/K \u524D\u540E \xB7 P \u4FDD\u7559 \xB7 M \u5F85\u5B9A \xB7 X \u5F03\u7528 \xB7 Space \u8FD4\u56DE",
  groupCompare: "\u7EC4\u5BF9\u6BD4 (G)",
  groupKindBurst: "\u8FDE\u62CD",
  groupKindScene: "\u540C\u573A\u666F",
  groupConfirm: "\u786E\u8BA4\u672C\u7EC4 (Enter)",
  groupRejectAll: "\u5168\u7EC4\u5F03\u7528 (X)",
  groupHint: "1\u20136 \u9009\u4E00\u5F20 \xB7 Enter \u786E\u8BA4\u672C\u7EC4\uFF08\u9009\u4E2D keep\uFF0C\u5176\u4F59 reject\uFF09 \xB7 \u2190/\u2192 \u6362\u7EC4 \xB7 Space \u8FD4\u56DE",
  calibration: "\u6821\u51C6",
  calibrationStart: "\u5F00\u59CB\u6821\u51C6",
  calibrationProgress: "\u7B2C {n} / {total} \u5F20",
  calibrationHint: "\u76F2\u8BC4\uFF1A\u53EA\u51ED\u8089\u773C\u5224\u65AD\uFF0C\u4E0D\u770B AI \u5206\u6570\u3002\u5B8C\u6210\u540E\u63ED\u793A\u4E00\u81F4\u7387\u4E0E\u5EFA\u8BAE\u9608\u503C\u3002",
  calibrationPrecision: "\u4FDD\u7559\u7CBE\u786E\u7387",
  calibrationRecall: "\u4FDD\u7559\u53EC\u56DE\u7387",
  calibrationF1: "\u4FDD\u7559 F1",
  calibrationAgreement: "\u4E00\u81F4\u7387",
  calibrationSuggested: "\u5EFA\u8BAE\u9608\u503C",
  calibrationApply: "\u5E94\u7528\u5EFA\u8BAE\u9608\u503C",
  calibrationApplied: "\u5DF2\u5E94\u7528\u5230\u9879\u76EE",
  calibrationNoSample: "\u8FD8\u6CA1\u6709\u5DF2\u8BC4\u5206\u7684\u7167\u7247\uFF0C\u5148\u8DD1\u4E00\u6B21\u5355\u5F20\u7CBE\u8BC4\u518D\u6821\u51C6\u3002",
  calibrationLast: "\u4E0A\u6B21\u6821\u51C6",
  settings: "\u8BBE\u7F6E",
  settingsTitle: "\u9879\u76EE\u8BBE\u7F6E",
  settingsBasic: "\u57FA\u7840",
  model: "\u6A21\u578B",
  modelRoute: "\u6A21\u578B\u8DEF\u7531",
  concurrency: "\u5E76\u53D1",
  gridSize: "\u7F51\u683C\u89C4\u683C",
  gridCols: "\u5217",
  gridRows: "\u884C",
  thresholds: "\u5224\u5B9A\u9608\u503C",
  thresholdKeep: "\u4FDD\u7559\u9608\u503C",
  thresholdMaybe: "\u5F85\u5B9A\u9608\u503C",
  grouping: "\u5206\u7EC4\u53C2\u6570",
  burstSeconds: "\u8FDE\u62CD\u65F6\u95F4\u7A97\uFF08\u79D2\uFF09",
  burstHamming: "\u8FDE\u62CD\u6C49\u660E\u8DDD\u79BB",
  sceneSeconds: "\u540C\u573A\u666F\u65F6\u95F4\u7A97\uFF08\u79D2\uFF09",
  sceneHamming: "\u540C\u573A\u666F\u6C49\u660E\u8DDD\u79BB",
  runOptions: "\u8FD0\u884C\u9009\u9879",
  stagePause: "\u9636\u6BB5\u95F4\u6682\u505C",
  offpeak: "\u53EA\u5728\u79BB\u5CF0\u65F6\u6BB5\u8C03\u7528",
  promptSection: "\u63D0\u793A\u8BCD",
  viewPrompt: "\u67E5\u770B\u63D0\u793A\u8BCD\u5168\u6587",
  save: "\u4FDD\u5B58\u8BBE\u7F6E",
  saveScenes: "\u4FDD\u5B58",
  saved: "\u5DF2\u4FDD\u5B58",
  settingsHint: "\u9608\u503C\u3001\u5206\u7EC4\u53C2\u6570\u4E0E\u63D0\u793A\u8BCD\u6539\u52A8\u5F71\u54CD\u540E\u7EED\u9636\u6BB5\uFF1B\u5206\u7EC4\u53C2\u6570\u9700\u8981\u91CD\u8DD1\u9884\u5904\u7406\u624D\u751F\u6548\u3002",
  sceneRescoreHint: "\u6CE8\u610F\uFF1A\u91CD\u8DD1\u5355\u5F20\u7CBE\u8BC4\u4F1A\u7528 v7 \u63D0\u793A\u8BCD\u91CD\u65B0\u8BC4\u5206\u5DF2\u8BC4\u8FC7\u7684\u7167\u7247\uFF0C\u5E76\u4EA7\u751F\u8D39\u7528\u3002",
  rerunStages: "\u91CD\u8DD1\u53D7\u5F71\u54CD\u9636\u6BB5",
  rerun: "\u91CD\u8DD1",
  settingsNoImageModel: "\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\u56FE\u7247\u8F93\u5165\uFF0CAI \u9636\u6BB5\u4F1A\u88AB\u7981\u7528\u3002",
  photos: "\u7167\u7247",
  close: "\u5173\u95ED",
  verdictKeep: "\u4FDD\u7559",
  verdictMaybe: "\u5F85\u5B9A",
  verdictReject: "\u5F03\u7528",
  stateOk: "\u6B63\u5E38",
  stateCandidate: "\u5019\u9009",
  stateUnreadable: "\u4E0D\u53EF\u8BFB",
  stateFilteredDup: "\u91CD\u590D",
  stateFilteredBlur: "\u6A21\u7CCA",
  stateFilteredExposure: "\u66DD\u5149\u5F02\u5E38",
  stateFilteredSmall: "\u5206\u8FA8\u7387\u8FC7\u5C0F",
  stateGridSelected: "\u7C97\u7B5B\u5165\u9009",
  stateGridRejected: "\u7C97\u7B5B\u843D\u9009",
  stateGridError: "\u7C97\u7B5B\u5931\u8D25",
  stateScored: "\u5DF2\u8BC4\u5206",
  stateScoreFailed: "\u8BC4\u5206\u5931\u8D25",
  runPending: "\u7B49\u5F85\u4E2D",
  runRunning: "\u8FD0\u884C\u4E2D",
  runPaused: "\u5DF2\u6682\u505C",
  runDone: "\u5DF2\u5B8C\u6210",
  runFailed: "\u5931\u8D25",
  runCancelled: "\u5DF2\u53D6\u6D88",
  statPhotos: "\u7167\u7247",
  statSkipped: "\u8DF3\u8FC7",
  statErrors: "\u9519\u8BEF",
  statSelected: "\u9009\u4E2D",
  statRejected: "\u843D\u9009",
  statFailed: "\u5931\u8D25",
  statGroups: "\u5206\u7EC4",
  statKept: "\u6DD8\u6C70",
  statScored: "\u8BC4\u5206",
  statDone: "\u5B8C\u6210",
  secondsShort: "\u79D2",
  minutesShort: "\u5206",
  etaLabel: "\u7EA6\u5269",
  phaseStart: "\u5F00\u59CB",
  phaseDone: "\u5B8C\u6210",
  phaseDerive: "\u89E3\u7801\u6D3E\u751F",
  phaseFilter: "\u6280\u672F\u8FC7\u6EE4",
  phaseGroup: "\u5206\u7EC4",
  retryFailedPhotos: "\u91CD\u8BD5\u5931\u8D25\u7167\u7247",
  language: "\u754C\u9762\u8BED\u8A00",
  languageAuto: "\u8DDF\u968F\u6D4F\u89C8\u5668",
  history: "\u8FD0\u884C\u8BB0\u5F55",
  samples: "\u62BD\u6837",
  aiRuns: "AI \u8FD0\u884C\u8BB0\u5F55",
  runHistorySubtitle: "\u6700\u8FD1\u9636\u6BB5\u68C0\u67E5\u70B9\u4E0E\u5168\u90E8 AI \u9636\u6BB5\u8FD0\u884C",
  runTabCheckpoints: "\u9636\u6BB5\u68C0\u67E5\u70B9",
  runTabAi: "AI \u5386\u53F2",
  runHistoryEmpty: "\u8FD8\u6CA1\u6709\u9636\u6BB5\u68C0\u67E5\u70B9\u3002",
  aiRunsEmpty: "\u8FD8\u6CA1\u6709 AI \u8FD0\u884C\u8BB0\u5F55\u3002",
  aiRunsLegacy: "\u65E7\u8BB0\u5F55\uFF08\u672A\u8BB0\u5F55\u6A21\u578B\uFF09",
  aiRunTokens: "Token \u8F93\u5165/\u8F93\u51FA",
  aiRunCalls: "\u8C03\u7528\u6B21\u6570",
  aiRunDuration: "\u8017\u65F6",
  clearSelection: "\u6E05\u7A7A",
  reviewEmpty: "\u6CA1\u6709\u7B26\u5408\u5F53\u524D\u7B5B\u9009\u7684\u7167\u7247",
  namePlaceholder: "2024 \u5A5A\u793C",
  destPlaceholder: "/Volumes/\u2026/\u7CBE\u9009",
  groupRank: "\u7EC4\u5185\u7B2C {rank}/{size}",
  nextStage: "\u4E0B\u4E00\u9636\u6BB5",
  previousPage: "\u4E0A\u4E00\u9875",
  nextPage: "\u4E0B\u4E00\u9875",
  previousGroup: "\u4E0A\u4E00\u7EC4",
  nextGroup: "\u4E0B\u4E00\u7EC4"
};
var en = {
  title: "Photo Picker",
  subtitle: "Pick a local photo folder, scan it, then run local preprocess (dedupe / technical filters / grouping).",
  newProject: "New project",
  sourceType: "Photo source",
  sourceLocal: "Local folder",
  sourceSmb: "SMB share",
  smbUnavailable: "unavailable",
  smbUrl: "SMB address",
  smbConnect: "Connect SMB",
  smbConnecting: "Waiting for system login/mount\u2026",
  smbConnected: "Mounted",
  smbHint: "e.g. smb://192.168.12.199/yueao; the password is stored by the system keychain, not the plugin.",
  networkOffline: "Network source disconnected",
  folder: "Photo folder",
  choose: "Choose with system dialog",
  choosingFolder: "Choosing\u2026",
  browse: "Browse",
  name: "Project name",
  theme: "Theme",
  budget: "Budget (CNY)",
  create: "Create project",
  creating: "Creating\u2026",
  projectList: "Projects",
  projects: "Projects",
  back: "Back to projects",
  scan: "Scan",
  preprocess: "Preprocess",
  running: "Running",
  empty: "No projects yet. Pick a photo folder to create one.",
  noPhotos: "No thumbnails yet. Run Scan, then Preprocess.",
  loading: "Loading\u2026",
  loadMore: "Scroll for more",
  retry: "Retry",
  errorTitle: "Something went wrong",
  themeMixed: "Mixed",
  themePortrait: "Portrait",
  themeLandscape: "Landscape",
  themeEvent: "Event",
  scenePortrait: "Portrait",
  sceneLandscape: "Landscape",
  sceneArchitecture: "Architecture",
  sceneStreet: "Street",
  sceneEvent: "Event",
  sceneFlower: "Flower",
  sceneWildlife: "Wildlife",
  sceneSculpture: "Sculpture",
  sceneOther: "Other",
  editScenes: "Edit scenes",
  deleteProject: "Delete",
  deleteProjectConfirm: "Delete project \u201C{name}\u201D? This removes its local workspace, database and thumbnails; source photos are untouched.",
  primaryScene: "Primary scene",
  primarySceneEmpty: "Select at least one scene first.",
  sceneEditHint: "Select 1\u20133 scenes; the primary scene drives scoring. Clearing all restores AI tags.",
  sceneSourceHuman: "Using manual scene tags",
  sceneSourceAi: "Using AI scene tags",
  resetScenes: "Restore AI tags",
  cancel: "Cancel",
  statusCreated: "New",
  statusScanned: "Scanned",
  statusPreprocessed: "Preprocessed",
  statusGridded: "Gridded",
  statusScored: "Scored",
  statusPaused: "Paused",
  statusFailed: "Failed",
  stageScan: "Scan",
  stagePreprocess: "Preprocess",
  stageGrid: "Grid triage",
  stageRank: "Rank group",
  stageScore: "Score photo",
  pause: "Pause",
  spent: "Spent",
  checkpoint: "Checkpoints",
  aiDisabled: "The current model does not accept image input, so AI stages are disabled.",
  review: "Review",
  sortLabel: "Sort",
  sceneFilter: "Scene",
  clearFilters: "Clear filters",
  filterAll: "All",
  filterKeep: "\u4FDD\u7559",
  filterMaybe: "\u5F85\u5B9A",
  filterReject: "\u5F03\u7528",
  sortScore: "By score (high\u2192low)",
  sortScoreAsc: "By score (low\u2192high)",
  sortTaken: "By time",
  sortPath: "By path",
  sortGroup: "By group",
  autoRun: "Auto run (scan\u2192score)",
  singleStep: "Single steps",
  autoDoneToast: "Auto run finished: {stages}",
  autoPausedToast: "Auto run paused after {stages}; next stage {next}",
  autoFailedToast: "Auto run failed: {error}",
  pipelineDone: "Auto run finished",
  pipelinePaused: "Auto run paused",
  pipelineFailed: "Auto run failed",
  revealInFinder: "Reveal in Finder",
  selectedCount: "Selected",
  undoAction: "Undo",
  export: "Export",
  projectsTab: "Projects",
  allPhotosTab: "All photos",
  allProjects: "All projects",
  selectedProjects: "{n} projects selected",
  verdictLabel: "Verdict",
  sortProject: "By project",
  exportFiltered: "Export filtered",
  exportSelected: "Export selected ({n})",
  globalExportTitle: "Cross-project export",
  exportScopeSelected: "Exporting {n} selected photos.",
  exportScopeFiltered: "No photos selected; exporting the current filter results.",
  exportLayout: "Directory layout",
  exportLayoutProject: "Project folders",
  exportLayoutFlat: "Flat",
  globalWallEmpty: "No photos match; adjust the project, scene, or verdict filters.",
  selectLoaded: "Select loaded",
  applyEdits: "Apply edit recipe",
  exportTitle: "Export photos",
  exportDest: "Destination",
  exportChoose: "Choose folder",
  exportBuckets: "Buckets",
  exportMode: "Mode",
  exportHardlink: "Hardlink",
  exportCopy: "Copy",
  exportPreview: "Preview",
  exportRun: "Export",
  exportResult: "Exported",
  exportInProgress: "Exporting\u2026",
  exportDoneToast: "Export complete: {count} photos",
  exportConflict: "Conflicts",
  exportSkipped: "Existing",
  exportSameVolume: "Same volume, hardlinks available",
  exportCrossVolume: "Cross volume, will fall back to copy",
  manifest: "manifest",
  dimensionComposition: "Composition",
  dimensionLight: "Light",
  dimensionColor: "Color",
  dimensionTechnique: "Technique",
  dimensionPostPotential: "Post",
  dimensionMoment: "Moment",
  postProcessing: "Suggestions",
  postCropLeft: "Crop left",
  postCropRight: "Crop right",
  postCropTop: "Crop top",
  postCropBottom: "Crop bottom",
  postCrop: "Crop",
  postExposure: "Exposure",
  postContrast: "Contrast",
  postSaturation: "Saturation",
  postSharpen: "Sharpen",
  postRotate: "Rotate",
  postStraighten: "Straighten",
  postWhiteBalance: "White balance",
  postWarm: "Warmer",
  postCool: "Cooler",
  postShadowLift: "Lift shadows",
  postHighlightRecover: "Recover highlights",
  postDenoise: "Denoise",
  editRecipe: "Edit recipe",
  editNoRecipe: "No structured edit recipe for this photo; tune it manually or re-run single scoring.",
  editRecipeAi: "AI suggestion",
  editRecipeHuman: "My edit",
  editRecipeReset: "Restore AI",
  editRecipeSave: "Save",
  aiScore: "AI score",
  aiRescore: "Re-score",
  aiScoring: "Scoring\u2026",
  scoreDone: "Scored: {score} \xB7 {verdict}",
  scoreFailed: "Scoring failed; see the error details",
  scoreSaveFirst: "Save the current edit before scoring",
  editTools: "Edit tools",
  editToolBasic: "Basic",
  editToolCurves: "Curves",
  editToolPresets: "Presets",
  editToolInfo: "Info",
  editPresetsHint: "Select 1\u20135 photos on the All Photos or a project wall to extract a custom style preset.",
  curveTitle: "Curves",
  curveHint: "Drag points; click to add, double-click to remove",
  curveChannels: "Curve channels",
  curveMaster: "RGB",
  curveLuma: "Brightness",
  curveRed: "Red",
  curveGreen: "Green",
  curveBlue: "Blue",
  curveGraphLabel: "Curve editor",
  curveResetChannel: "Reset channel",
  curveResetAll: "Reset all",
  curveEditHint: "RGB is the master curve; R/G/B correct channels, and Brightness adjusts luminance while preserving hue.",
  curveBuiltinPresets: "Built-in curves",
  curveMyPresets: "My style presets",
  curvePresetSoftContrast: "Soft contrast",
  curvePresetSoftContrastHint: "Gentle S-curve that preserves shadow and highlight detail",
  curvePresetStrongContrast: "Strong contrast",
  curvePresetStrongContrastHint: "More pronounced separation of light and dark",
  curvePresetShadowLift: "Lift shadows",
  curvePresetShadowLiftHint: "Opens up dark areas for backlit or low-key photos",
  curvePresetHighlightRolloff: "Roll off highlights",
  curvePresetHighlightRolloffHint: "Softens the highlight transition",
  curvePresetMatteFade: "Matte fade",
  curvePresetMatteFadeHint: "Film-like lifted blacks and lowered whites",
  curvePresetWarmFilm: "Warm film",
  curvePresetWarmFilmHint: "Warm highlights/midtones with slightly cool shadows",
  curvePresetCoolCinema: "Cool cinema",
  curvePresetCoolCinemaHint: "Cool shadows with a teal-blue cast",
  styleExtractAction: "Extract style",
  styleExtractTitle: "Extract style from samples",
  styleSampleCount: "{n} sample photos selected",
  styleName: "Preset name",
  styleNameHint: "Leave empty to use the AI suggestion",
  styleNameAiPlaceholder: "AI names it",
  styleUseAi: "Let AI analyze the samples",
  styleAiHint: "Sends one contact sheet of 1\u20135 samples to the current project image model; one call only.",
  styleLocalHint: "No model call; uses local luminance and RGB statistics only.",
  styleExtracting: "Extracting\u2026",
  styleExtracted: "Saved style preset \u201C{name}\u201D",
  styleSourceAi: "AI analysis",
  styleSourceLocal: "Local statistics",
  deleteTemplate: "Delete",
  editRecipeCropReadonly: "Crop",
  cropEdit: "Crop image",
  cropTitle: "Crop",
  cropHint: "Drag the frame to crop; guides appear while dragging",
  cropOriginal: "Original",
  cropArea: "Crop area",
  cropHandleNw: "Resize top left",
  cropHandleN: "Resize top",
  cropHandleNe: "Resize top right",
  cropHandleE: "Resize right",
  cropHandleSe: "Resize bottom right",
  cropHandleS: "Resize bottom",
  cropHandleSw: "Resize bottom left",
  cropHandleW: "Resize left",
  cropFree: "Free",
  cropSwap: "Swap sides",
  cropReset: "Reset crop",
  cropCancel: "Cancel crop",
  cropFinish: "Save & finish",
  editBefore: "Before",
  editAfter: "After",
  editToggleHint: "Click to switch original/edited",
  gridGuide: "Rule of thirds",
  crossGuide: "Crosshair",
  editCrop: "Crop",
  editCropKeep: "Keep",
  editCropLeft: "Left",
  editCropTop: "Top",
  editCropNone: "Uncropped",
  editRotate: "Straighten",
  editExposure: "Exposure",
  editContrast: "Contrast",
  editSaturation: "Saturation",
  editSharpen: "Sharpen",
  editExport: "Apply edit recipes (JPEG copies)",
  editExportHint: "Applying edits forces copy mode; source files are never modified. Photos without a recipe are copied unchanged.",
  subject: "Subject",
  caption: "Caption",
  reason: "Reason",
  scoreLabel: "Score",
  backToWall: "Back to wall",
  keep: "Keep (P)",
  maybe: "Maybe (M)",
  reject: "Reject (X)",
  keyboardHint: "J/K prev/next \xB7 P keep \xB7 M maybe \xB7 X reject \xB7 Space back",
  groupCompare: "Compare group (G)",
  groupKindBurst: "Burst",
  groupKindScene: "Scene",
  groupConfirm: "Confirm group (Enter)",
  groupRejectAll: "Reject group (X)",
  groupHint: "1\u20136 pick one \xB7 Enter confirm (chosen keep, rest reject) \xB7 \u2190/\u2192 switch group \xB7 Space back",
  calibration: "Calibration",
  calibrationStart: "Start calibration",
  calibrationProgress: "{n} / {total}",
  calibrationHint: "Blind review: judge by eye only, AI scores stay hidden. Finish to reveal agreement and a suggested threshold.",
  calibrationPrecision: "Keep precision",
  calibrationRecall: "Keep recall",
  calibrationF1: "Keep F1",
  calibrationAgreement: "Agreement",
  calibrationSuggested: "Suggested threshold",
  calibrationApply: "Apply suggested threshold",
  calibrationApplied: "Applied to project",
  calibrationNoSample: "No scored photos yet. Run single-photo scoring first.",
  calibrationLast: "Previous calibration",
  settings: "Settings",
  settingsTitle: "Project settings",
  settingsBasic: "Basics",
  model: "Model",
  modelRoute: "Model route",
  concurrency: "Concurrency",
  gridSize: "Grid size",
  gridCols: "Columns",
  gridRows: "Rows",
  thresholds: "Verdict thresholds",
  thresholdKeep: "Keep threshold",
  thresholdMaybe: "Maybe threshold",
  grouping: "Grouping",
  burstSeconds: "Burst window (s)",
  burstHamming: "Burst hamming",
  sceneSeconds: "Scene window (s)",
  sceneHamming: "Scene hamming",
  runOptions: "Run options",
  stagePause: "Pause between stages",
  offpeak: "Only call during off-peak hours",
  promptSection: "Prompts",
  viewPrompt: "View full prompts",
  save: "Save settings",
  saveScenes: "Save",
  saved: "Saved",
  settingsHint: "Thresholds, grouping and prompt changes affect later stages; grouping needs a preprocess re-run.",
  sceneRescoreHint: "Note: rerunning single-photo scoring will rescore already-scored photos with the v7 prompt and incur cost.",
  rerunStages: "Re-run affected stages",
  rerun: "Re-run",
  settingsNoImageModel: "The current model does not accept image input; AI stages will be disabled.",
  photos: "photos",
  close: "Close",
  verdictKeep: "Keep",
  verdictMaybe: "Maybe",
  verdictReject: "Reject",
  stateOk: "ok",
  stateCandidate: "candidate",
  stateUnreadable: "unreadable",
  stateFilteredDup: "duplicate",
  stateFilteredBlur: "blurry",
  stateFilteredExposure: "bad exposure",
  stateFilteredSmall: "too small",
  stateGridSelected: "grid selected",
  stateGridRejected: "grid rejected",
  stateGridError: "grid error",
  stateScored: "scored",
  stateScoreFailed: "score failed",
  runPending: "pending",
  runRunning: "running",
  runPaused: "paused",
  runDone: "done",
  runFailed: "failed",
  runCancelled: "cancelled",
  statPhotos: "photos",
  statSkipped: "skipped",
  statErrors: "errors",
  statSelected: "selected",
  statRejected: "rejected",
  statFailed: "failed",
  statGroups: "groups",
  statKept: "kept",
  statScored: "scored",
  statDone: "done",
  secondsShort: "s",
  minutesShort: "min",
  etaLabel: "about",
  phaseStart: "start",
  phaseDone: "done",
  phaseDerive: "decoding",
  phaseFilter: "filtering",
  phaseGroup: "grouping",
  retryFailedPhotos: "Retry failed photos",
  language: "Language",
  languageAuto: "Follow browser",
  history: "Run history",
  samples: "Samples",
  aiRuns: "AI run history",
  runHistorySubtitle: "Latest stage checkpoints and all AI stage runs",
  runTabCheckpoints: "Stage checkpoints",
  runTabAi: "AI history",
  runHistoryEmpty: "No stage checkpoints yet.",
  aiRunsEmpty: "No AI runs recorded yet.",
  aiRunsLegacy: "Legacy run (no model recorded)",
  aiRunTokens: "Tokens in/out",
  aiRunCalls: "Calls",
  aiRunDuration: "Duration",
  clearSelection: "Clear",
  reviewEmpty: "No photos match this filter",
  namePlaceholder: "2024 wedding",
  destPlaceholder: "/Volumes/\u2026/selects",
  groupRank: "rank {rank}/{size} in group",
  nextStage: "next stage",
  previousPage: "Previous page",
  nextPage: "Next page",
  previousGroup: "Previous group",
  nextGroup: "Next group"
};
var STORAGE_KEY = "photoPicker.lang";
var listeners = /* @__PURE__ */ new Set();
function detectLanguage(nav, stored) {
  const override = stored ?? (typeof localStorage === "undefined" ? null : localStorage.getItem(STORAGE_KEY));
  if (override === "zh" || override === "en") return override;
  const candidates = [];
  const source = nav ?? (typeof navigator === "undefined" ? void 0 : navigator);
  if (source !== void 0) {
    if (Array.isArray(source.languages)) candidates.push(...source.languages);
    if (typeof source.language === "string") candidates.push(source.language);
  }
  for (const candidate of candidates) {
    const language = String(candidate).toLowerCase();
    if (language.startsWith("zh")) return "zh";
    if (language.startsWith("en")) return "en";
  }
  return "en";
}
function getLanguage() {
  return detectLanguage();
}
function setLanguage(value) {
  if (typeof localStorage !== "undefined") {
    if (value === "auto") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, value);
  }
  for (const listener of listeners) listener();
}
function subscribeLanguage(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
var POST_OP_KEYS = {
  crop_left: "postCropLeft",
  crop_right: "postCropRight",
  crop_top: "postCropTop",
  crop_bottom: "postCropBottom",
  crop: "postCrop",
  exposure: "postExposure",
  contrast: "postContrast",
  saturation: "postSaturation",
  sharpen: "postSharpen",
  rotate: "postRotate",
  straighten: "postStraighten",
  white_balance: "postWhiteBalance",
  warm: "postWarm",
  cool: "postCool",
  shadow_lift: "postShadowLift",
  highlight_recover: "postHighlightRecover",
  denoise: "postDenoise"
};
function postProcessingLabel(t, code) {
  const direct = POST_OP_KEYS[code];
  if (direct !== void 0) return t(direct);
  const cut = code.lastIndexOf("_");
  if (cut <= 0) return code;
  const operation = code.slice(0, cut);
  const value = code.slice(cut + 1);
  const key = POST_OP_KEYS[operation];
  if (key === void 0 || value === "") return code;
  return `${t(key)} ${value}`;
}
function translate(language, key) {
  const dictionary = language === "zh" ? zh : en;
  return dictionary[key] ?? en[key] ?? zh[key] ?? key;
}

// plugin/src/client/theme.js
var STYLES = `
.pp-page {
  --pp-space-1: 4px; --pp-space-2: 8px; --pp-space-3: 12px;
  --pp-space-4: 16px; --pp-space-5: 24px; --pp-space-6: 32px;
  --pp-radius-control: 8px; --pp-radius-card: 14px;
  --pp-control-h: 34px; --pp-control-h-sm: 30px;
  --pp-status-keep: #2f9e5f; --pp-status-maybe: #d09a2b; --pp-status-reject: #cc4b3f;
  height: 100%;
  min-height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-gutter: stable;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.pp-page *, .pp-page *::before, .pp-page *::after { box-sizing: border-box; }
.pp-page img { display: block; }
.pp-page ::selection { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent); }
.pp-page ::-webkit-scrollbar { width: 10px; height: 10px; }
.pp-page ::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-border-l2); border-radius: 999px;
  border: 2px solid var(--dsw-alias-bg-base);
}
.pp-page ::-webkit-scrollbar-track { background: transparent; }
.pp-page button { transition: background-color .15s ease, border-color .15s ease, transform .1s ease, box-shadow .15s ease; }
.pp-page button:not(:disabled):hover { filter: brightness(.985); }
.pp-page button:not(:disabled):active { transform: translateY(1px); }
.pp-page button:disabled { opacity: .45; cursor: not-allowed; }
.pp-page button:focus-visible, .pp-page input:focus-visible, .pp-page select:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px;
}
.pp-page summary { outline: none; }

.pp-shell { max-width: 1180px; margin: 0 auto; padding: 0 clamp(20px, 4vw, 44px) 72px; }

.pp-header {
  display: flex; align-items: flex-start; gap: 18px; flex-wrap: wrap;
  padding: 30px 0 22px;
}
.pp-title-wrap { display: flex; align-items: flex-start; gap: 12px; }
.pp-mark {
  width: 38px; height: 38px; flex: none; border-radius: 11px;
  display: grid; place-items: center; color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-bg-layer-2));
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, var(--dsw-alias-border-l1));
}
.pp-title { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.015em; }
.pp-subtitle { margin: 3px 0 0; color: var(--dsw-alias-label-secondary); font-size: 13px; max-width: 620px; }
.pp-header-actions { margin-left: auto; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.pp-lang {
  border: 1px solid var(--dsw-alias-border-l1); background: transparent;
  color: var(--dsw-alias-label-secondary); border-radius: 999px;
  padding: 5px 11px; font-size: 12px; font-weight: 600; cursor: pointer;
}
.pp-lang:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }

.pp-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: var(--pp-control-h); padding: 7px 13px; border-radius: var(--pp-radius-control);
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  font-size: 13px; font-weight: 500; line-height: 1.3;
  white-space: nowrap; cursor: pointer;
}
.pp-button-primary {
  background: var(--dsw-alias-button-primary-fill);
  border-color: transparent;
  color: var(--dsw-alias-label-primary-foreground);
  font-weight: 600;
}
.pp-button-danger {
  background: color-mix(in srgb, var(--dsw-alias-state-danger-primary, #cc4b3f) 10%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-state-danger-primary, #cc4b3f) 34%, var(--dsw-alias-border-l1));
  color: var(--dsw-alias-state-danger-primary, #a93b32);
}
.pp-button-danger:hover { border-color: var(--dsw-alias-state-danger-primary, #a93b32); }
.pp-button-sm { min-height: var(--pp-control-h-sm); padding: 5px 10px; font-size: 12px; }
.pp-page-nav { display: flex; align-items: center; min-height: 30px; }
.pp-back {
  display: inline-flex; align-items: center; gap: 5px;
  height: 30px; padding: 0 10px 0 8px;
  border: 1px solid transparent; border-radius: 8px;
  background: transparent; color: var(--dsw-alias-label-secondary);
  font-size: 13px; font-weight: 500; line-height: 1; cursor: pointer;
}
.pp-back svg { flex: none; opacity: .8; }
.pp-back:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.pp-close {
  width: 30px; height: 30px; padding: 0; flex: none;
  display: grid; place-items: center;
  border: 1px solid transparent; border-radius: 8px;
  background: transparent; color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.pp-close:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.pp-modal-head .pp-close { margin-left: auto; }

.pp-muted { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.pp-scene-chips { display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.pp-chip {
  display: inline-flex; align-items: center; background: var(--dsw-alias-bg-layer-2);
  border-radius: 999px; padding: 2px 9px; font-size: 11px;
  color: var(--dsw-alias-label-secondary); line-height: 1.6; white-space: nowrap;
}
.pp-error { color: var(--dsw-alias-state-danger-primary, #d0453a); font-size: 12px; }
.pp-section-title {
  font-size: 11px; font-weight: 700; letter-spacing: .06em;
  color: var(--dsw-alias-label-secondary); text-transform: uppercase;
}
.pp-card {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 14px;
}
.pp-panel { padding: 16px; display: grid; gap: 12px; }

.pp-projects { display: grid; gap: 10px; }
.pp-project-wrap { position: relative; }
.pp-project-wrap .pp-project { padding-right: 18px; }
.pp-project-delete {
  position: absolute; top: 15px; right: 18px; z-index: 1;
  width: 28px; height: 28px; display: grid; place-items: center;
  padding: 0; border-radius: 8px;
  border: 1px solid transparent; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer;
  opacity: 0; transition: opacity .15s ease, background-color .15s ease, color .15s ease, border-color .15s ease;
}
.pp-project-wrap:hover .pp-project-delete, .pp-project-wrap:focus-within .pp-project-delete, .pp-project-delete:focus-visible { opacity: 1; }
.pp-project-wrap:hover .pp-project-delete, .pp-project-wrap:focus-within .pp-project-delete { transform: translateY(-1px); }
.pp-project-wrap:hover .pp-chevron, .pp-project-wrap:focus-within .pp-chevron { opacity: 0; }
.pp-project-delete:hover {
  color: var(--dsw-alias-state-danger-primary, #cc4b3f);
  background: color-mix(in srgb, var(--dsw-alias-state-danger-primary, #cc4b3f) 9%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-state-danger-primary, #cc4b3f) 24%, var(--dsw-alias-border-l1));
}
.pp-project {
  display: grid; gap: 8px; width: 100%; text-align: left; padding: 16px 18px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1); color: inherit; font: inherit;
  cursor: pointer;
}
.pp-project:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, var(--dsw-alias-border-l1));
  box-shadow: 0 10px 26px rgba(0, 0, 0, .07); transform: translateY(-1px);
}
.pp-project-top { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.pp-project-name { font-size: 15px; font-weight: 650; }
.pp-chevron { margin-left: auto; color: var(--dsw-alias-label-secondary); font-size: 15px; }
.pp-project-path {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px; color: var(--dsw-alias-label-secondary);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.pp-project-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.pp-project-spent { margin-left: auto; color: var(--dsw-alias-label-secondary); font-size: 11px; white-space: nowrap; }

.pp-state {
  display: flex; align-items: center; gap: 12px;
  padding: 16px 18px; border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.pp-state-error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-danger-primary, #cc4b3f) 38%, var(--dsw-alias-border-l1));
  background: color-mix(in srgb, var(--dsw-alias-state-danger-primary, #cc4b3f) 5%, var(--dsw-alias-bg-layer-1));
}
.pp-state-icon {
  width: 30px; height: 30px; flex: none; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
  font-size: 14px; font-weight: 700;
}
.pp-state-error .pp-state-icon {
  background: color-mix(in srgb, var(--dsw-alias-state-danger-primary, #cc4b3f) 12%, transparent);
  color: var(--dsw-alias-state-danger-primary, #cc4b3f);
}
.pp-state-copy { display: grid; gap: 2px; flex: 1; min-width: 0; }
.pp-state-copy strong { font-size: 13px; font-weight: 600; }
.pp-state-copy span { color: var(--dsw-alias-label-secondary); font-size: 12px; overflow-wrap: anywhere; }
.pp-spinner {
  width: 14px; height: 14px; border-radius: 50%;
  border: 2px solid var(--dsw-alias-border-l2); border-top-color: var(--dsw-alias-brand-primary);
  animation: pp-spin .7s linear infinite;
}
@keyframes pp-spin { to { transform: rotate(360deg); } }
.pp-empty {
  display: grid; gap: 12px; justify-items: center; text-align: center;
  padding: 56px 24px; border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 16px; background: var(--dsw-alias-bg-layer-1);
}
.pp-empty-icon {
  width: 52px; height: 52px; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary);
}
.pp-empty h2 { margin: 0; font-size: 16px; font-weight: 600; }
.pp-empty p { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 13px; max-width: 420px; }

.pp-summary {
  padding: 18px 20px; display: grid; gap: 16px;
  background:
    linear-gradient(180deg,
      color-mix(in srgb, var(--dsw-alias-brand-primary) 4%, var(--dsw-alias-bg-layer-1)) 0%,
      var(--dsw-alias-bg-layer-1) 180px);
}
.pp-detail { display: grid; gap: 16px; }
.pp-summary-top { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.pp-project-title { font-size: 20px; font-weight: 650; letter-spacing: -.01em; }
.pp-pill {
  display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px;
  border-radius: 999px; font-size: 11px; font-weight: 600; line-height: 1.5;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}
.pp-pill[data-tone="keep"] { background: color-mix(in srgb, var(--pp-status-keep) 16%, transparent); color: color-mix(in srgb, var(--pp-status-keep) 58%, var(--dsw-alias-label-primary)); }
.pp-pill[data-tone="maybe"] { background: color-mix(in srgb, var(--pp-status-maybe) 18%, transparent); color: color-mix(in srgb, var(--pp-status-maybe) 58%, var(--dsw-alias-label-primary)); }
.pp-pill[data-tone="reject"] { background: color-mix(in srgb, var(--pp-status-reject) 14%, transparent); color: color-mix(in srgb, var(--pp-status-reject) 58%, var(--dsw-alias-label-primary)); }
.pp-pill[data-tone="live"] { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent); color: var(--dsw-alias-brand-primary); }
.pp-summary-path { margin-left: auto; max-width: 46%; }
.pp-path {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px; color: var(--dsw-alias-label-secondary);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%;
}
.pp-calibration-summary { display: grid; gap: 12px; }
.pp-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(104px, 1fr)); gap: 8px; }
.pp-stat {
  display: grid; gap: 1px; padding: 10px 12px; border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2);
}
.pp-stat-value { font-size: 20px; font-weight: 650; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.pp-stat-label { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.pp-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.pp-actions-right { justify-content: flex-end; }
.pp-modal-foot { display: flex; justify-content: flex-end; align-items: center; gap: 8px; }
.pp-actions-end { margin-left: auto; display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.pp-menu {
  position: absolute; top: calc(100% + 6px); left: 0; z-index: 25;
  display: grid; gap: 4px; min-width: 180px; padding: 6px;
  background: var(--dsw-alias-bg-overlay); border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px; box-shadow: 0 16px 40px rgba(0, 0, 0, .18);
}
.pp-menu button { justify-content: flex-start !important; text-align: left; }

.pp-steps { display: flex; gap: 6px; flex-wrap: wrap; }
.pp-step {
  display: inline-flex; align-items: center; gap: 7px; padding: 5px 11px;
  border-radius: 999px; background: var(--dsw-alias-bg-layer-2);
  font-size: 12px; color: var(--dsw-alias-label-secondary);
}
.pp-step strong { font-weight: 600; color: var(--dsw-alias-label-primary); }
.pp-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--dsw-alias-border-l2); flex: none; }
.pp-dot[data-status="done"] { background: var(--pp-status-keep); }
.pp-dot[data-status="running"] { background: var(--dsw-alias-brand-primary); animation: pp-pulse 1.2s ease-in-out infinite; }
.pp-dot[data-status="paused"] { background: var(--pp-status-maybe); }
.pp-dot[data-status="failed"], .pp-dot[data-status="cancelled"] { background: var(--pp-status-reject); }

.pp-progress { display: grid; gap: 5px; }
.pp-progress-track { height: 6px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); overflow: hidden; }
.pp-progress-fill {
  height: 100%; border-radius: 999px; background: var(--dsw-alias-brand-primary);
  transition: width .3s ease;
}

.pp-history { overflow: hidden; }
.pp-history > summary {
  display: flex; align-items: center; gap: 8px; padding: 14px 18px;
  cursor: pointer; list-style: none; font-size: 13px; font-weight: 600;
}
.pp-history > summary::-webkit-details-marker { display: none; }
.pp-history > summary::after {
  content: ''; display: block; flex: none; align-self: center;
  width: 7px; height: 7px; margin-left: auto;
  border-right: 1.5px solid var(--dsw-alias-label-secondary);
  border-bottom: 1.5px solid var(--dsw-alias-label-secondary);
  transform: rotate(45deg); transform-origin: center;
  transition: transform .15s ease;
}
.pp-history[open] > summary::after { transform: rotate(225deg); }
.pp-history-count { margin-left: 6px; }
.pp-history-subtitle {
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-size: 11px; font-weight: 400; color: var(--dsw-alias-label-secondary);
}
.pp-history-body { border-top: 1px solid var(--dsw-alias-border-l1); }
.pp-run-toolbar { padding: 12px 18px 10px; }
.pp-run-tabs {
  display: grid; grid-template-columns: 1fr 1fr; gap: 3px; padding: 3px;
  border-radius: 10px; background: var(--dsw-alias-bg-layer-2);
}
.pp-run-tabs button {
  display: flex; align-items: center; justify-content: center; gap: 6px;
  min-width: 0; border: 0; background: transparent; padding: 7px 10px;
  border-radius: 8px; color: var(--dsw-alias-label-secondary); font-size: 12px; cursor: pointer;
}
.pp-run-tabs button.active {
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 2px rgba(0, 0, 0, .1);
}
.pp-run-tab-count {
  min-width: 18px; padding: 1px 5px; border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
  font-size: 10px; line-height: 1.6; text-align: center;
}
.pp-run-tabs button.active .pp-run-tab-count {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
}
.pp-run-row {
  padding: 12px 18px; border-top: 1px solid var(--dsw-alias-border-l1); font-size: 12px;
}
.pp-run-row:first-child { border-top: 0; }
.pp-run-main { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; }
.pp-run-main strong { font-weight: 600; }
.pp-run-cost { margin-left: auto; flex: none; }
.pp-run-meta {
  display: flex; gap: 10px; flex-wrap: wrap; margin-top: 5px;
  font-size: 11px; color: var(--dsw-alias-label-secondary);
}
.pp-run-error { color: var(--pp-status-reject); }
.pp-run-empty { padding: 16px 18px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.pp-run-load-more { display: flex; justify-content: center; padding: 4px 18px 14px; }
.pp-run-samples { margin-top: 8px; }
.pp-run-samples > summary { cursor: pointer; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.pp-run-samples > div { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 6px; margin-top: 8px; }
.pp-run-samples img {
  width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 7px;
  background: var(--dsw-alias-bg-layer-2);
}

.pp-review { display: grid; gap: 12px; }
.pp-toolbar {
  position: sticky; top: 0; z-index: 12;
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  padding: 10px 12px; border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 86%, transparent);
  backdrop-filter: blur(12px);
}
.pp-toolbar-group { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; min-width: 0; }
.pp-toolbar-end { margin-left: auto; }
.pp-toolbar-field { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.pp-seg {
  display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
}
.pp-seg button {
  border: 0 !important; background: transparent !important; padding: 5px 11px !important;
  border-radius: 999px !important; font-size: 12px !important; font-weight: 500;
  color: var(--dsw-alias-label-secondary) !important; cursor: pointer; box-shadow: none !important;
}
.pp-seg button.active {
  background: var(--dsw-alias-bg-layer-1) !important; color: var(--dsw-alias-label-primary) !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, .1) !important;
}

.pp-load-more { padding: 18px 0 4px; text-align: center; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.pp-wall { position: relative; }
.pp-wall-row { position: absolute; left: 0; right: 0; display: grid; gap: 10px; }
.pp-tile-wrap { position: relative; }
.pp-tile {
  display: block; width: 100%; padding: 0 !important; border-radius: 12px !important;
  border: 1px solid var(--dsw-alias-border-l1) !important; overflow: hidden;
  background: var(--dsw-alias-bg-layer-2) !important; cursor: pointer; position: relative;
}
.pp-tile:hover { transform: translateY(-2px); box-shadow: 0 12px 26px rgba(0, 0, 0, .14); }
.pp-tile.selected { border-color: var(--dsw-alias-brand-primary) !important; box-shadow: 0 0 0 2px var(--dsw-alias-brand-primary); }
.pp-tile img { width: 100%; aspect-ratio: 1; object-fit: cover; }
.pp-tile-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; }
.pp-tile-score {
  position: absolute; top: 8px; left: 8px; padding: 2px 8px; border-radius: 999px;
  background: rgba(0, 0, 0, .62); color: #fff; font-size: 11px; font-weight: 600;
  backdrop-filter: blur(4px);
}
.pp-tile-scenes {
  position: absolute; left: 8px; bottom: 9px; max-width: calc(100% - 80px);
  padding: 2px 7px; border-radius: 999px;
  background: rgba(0, 0, 0, .62); color: #fff;
  font-size: 10px; line-height: 1.5; white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis;
  backdrop-filter: blur(4px);
}
.pp-tile-human {
  position: absolute; right: 8px; bottom: 9px; padding: 2px 7px; border-radius: 999px;
  background: rgba(0, 0, 0, .62); color: #fff; font-size: 10px;
}
.pp-check {
  appearance: none; -webkit-appearance: none;
  position: absolute; top: 8px; right: 8px; width: 20px; height: 20px;
  margin: 0; cursor: pointer; border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, .92);
  background: rgba(0, 0, 0, .3); backdrop-filter: blur(6px);
  box-shadow: 0 1px 3px rgba(0, 0, 0, .25);
  opacity: 0; transition: opacity .15s ease, background-color .15s ease, border-color .15s ease;
}
.pp-tile-wrap:hover .pp-check,
.pp-tile-wrap:focus-within .pp-check,
.pp-check:checked { opacity: 1; }
.pp-check:checked {
  background-color: var(--dsw-alias-brand-primary);
  border-color: var(--dsw-alias-brand-primary);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.2 6.3 4.8 8.8 9.8 3.4' fill='none' stroke='white' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-size: 12px 12px; background-position: center; background-repeat: no-repeat;
}
@media (hover: none) { .pp-check { opacity: 1; } .pp-project-delete { opacity: 1; } .pp-project-wrap .pp-chevron { display: none; } }
.pp-batch {
  position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%);
  z-index: 45; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  padding: 10px 12px; border-radius: 999px;
  background: var(--dsw-alias-bg-overlay); border: 1px solid var(--dsw-alias-border-l1);
  box-shadow: 0 18px 44px rgba(0, 0, 0, .28);
}
.pp-batch .pp-muted { padding-left: 4px; }

.pp-single { display: grid; gap: 12px; }
.pp-single-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.pp-single-body {
  display: grid; grid-template-columns: minmax(0, 1fr) 308px;
  gap: 16px; align-items: start;
}
.pp-stage {
  display: grid; place-items: center; min-height: 320px; padding: 14px;
  border-radius: 16px; background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
}
.pp-stage img {
  max-width: 100%; max-height: 72vh; border-radius: 10px;
  object-fit: contain;
}
.pp-stage-frame { position: relative; display: inline-block; max-width: 100%; line-height: 0; }
.pp-stage-frame > img { display: block; }
.pp-guide { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
.pp-guide span { position: absolute; background: rgba(255, 255, 255, .72); box-shadow: 0 0 2px rgba(0, 0, 0, .55); }
.pp-guide .v { top: 0; bottom: 0; width: 1px; }
.pp-guide .h { left: 0; right: 0; height: 1px; }
.pp-stage-tools {
  position: absolute; top: 10px; left: 10px; z-index: 2;
  display: flex; gap: 4px; line-height: 1.2;
}
.pp-tool-btn {
  padding: 4px 8px; border-radius: 999px; cursor: pointer;
  border: 1px solid rgba(255, 255, 255, .28);
  background: rgba(0, 0, 0, .5); color: #fff;
  font-size: 11px; line-height: 1.2;
  backdrop-filter: blur(6px);
}
.pp-tool-btn[aria-pressed="true"] {
  background: var(--dsw-alias-brand-primary);
  border-color: var(--dsw-alias-brand-primary);
  color: #fff;
}
.pp-stage-scenes {
  position: absolute; left: 10px; bottom: 10px; z-index: 2;
  max-width: calc(100% - 20px); padding: 4px 9px; border-radius: 999px;
  background: rgba(0, 0, 0, .58); color: #fff;
  font-size: 11px; line-height: 1.3; white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis;
  backdrop-filter: blur(6px);
}
.pp-photo-badge {
  position: absolute; top: 10px; right: 10px; z-index: 2;
  padding: 4px 9px; border-radius: 999px; cursor: pointer;
  border: 1px solid rgba(255, 255, 255, .28);
  background: rgba(0, 0, 0, .58); color: #fff;
  font-size: 11px; line-height: 1.2;
  backdrop-filter: blur(6px);
}
.pp-photo-badge:hover { border-color: rgba(255, 255, 255, .55); }
.pp-meters { display: grid; gap: 8px; }
.pp-meter {
  display: grid; grid-template-columns: 58px 1fr 24px; gap: 8px;
  align-items: center; font-size: 12px;
}
.pp-meter-track { height: 6px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); overflow: hidden; }
.pp-meter-fill { height: 100%; border-radius: 999px; background: var(--dsw-alias-brand-primary); }
.pp-kbd {
  font-size: 11px; line-height: 1.6; color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-2); border-radius: 9px; padding: 7px 9px;
}
.pp-reason { font-size: 13px; line-height: 1.65; }
.pp-chips { display: flex; gap: 6px; flex-wrap: wrap; }

.pp-compare-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }
.pp-compare-card {
  position: relative; padding: 0 !important; overflow: hidden; cursor: pointer;
  border-radius: 12px !important; border: 2px solid transparent !important;
  background: var(--dsw-alias-bg-layer-2) !important;
}
.pp-compare-card.selected {
  border-color: var(--dsw-alias-brand-primary) !important;
  box-shadow: 0 0 0 2px var(--dsw-alias-brand-primary);
}
.pp-compare-card img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.pp-compare-badge {
  position: absolute; top: 8px; left: 8px; padding: 2px 8px; border-radius: 999px;
  background: rgba(0, 0, 0, .62); color: #fff; font-size: 11px; font-weight: 600;
}

.pp-drawer-scrim { position: fixed; inset: 0; z-index: 80; background: rgba(0, 0, 0, .32); }
.pp-overlay {
  position: fixed; inset: 0; z-index: 80; display: grid; place-items: center;
  padding: 20px; background: rgba(0, 0, 0, .38); backdrop-filter: blur(3px);
}
.pp-modal {
  width: min(680px, 94vw); max-height: 88vh; overflow: auto;
  display: grid; gap: 14px; padding: 20px;
  background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 16px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, .3);
  animation: pp-rise .18s ease;
}
.pp-modal-head { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 650; }
.pp-modal-head button { margin-left: auto; }
.pp-drawer {
  position: fixed; top: 0; right: 0; bottom: 0; z-index: 80;
  width: min(460px, 96vw); overflow: auto; display: grid; gap: 16px; align-content: start;
  padding: 20px; background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary);
  border-left: 1px solid var(--dsw-alias-border-l1);
  box-shadow: -24px 0 70px rgba(0, 0, 0, .25);
  animation: pp-slide .18s ease;
}
.pp-tabs {
  display: flex; width: 100%; padding: 3px; gap: 3px;
  border-radius: 11px; background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
}
.pp-tab {
  flex: 1 1 0; min-width: 0; padding: 8px 12px;
  border: 0 !important; border-radius: 8px;
  background: transparent; color: var(--dsw-alias-label-secondary);
  font-size: 13px; font-weight: 500; line-height: 1.35;
  cursor: pointer; text-align: center;
}
.pp-tab:hover { color: var(--dsw-alias-label-primary); }
.pp-tab[aria-selected="true"] {
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 3px rgba(0, 0, 0, .14);
}
.pp-form { display: grid; gap: 12px; }
.pp-recipe-card-head { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; }
.pp-recipe-card-head .pp-section-title { margin: 0; }
.pp-recipe-card-head .pp-button { margin-left: auto; }
.pp-recipe-source { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.pp-recipe-editor-grid { display: grid; gap: 14px; margin-top: 8px; }
.pp-recipe-actions { display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 8px; }
.pp-crop-summary { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 8px; }
.pp-crop-summary > .pp-muted { min-width: 0; }
.pp-crop-toolbar { display: grid; gap: 8px; margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--dsw-alias-border-l1); }
.pp-crop-ratios { display: flex; flex-wrap: wrap; gap: 5px; }
.pp-crop-ratio {
  min-height: 28px; padding: 3px 8px; border-radius: 7px; cursor: pointer;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary); font-size: 11px; font-weight: 500;
}
.pp-crop-ratio:hover { border-color: var(--dsw-alias-border-l2); color: var(--dsw-alias-label-primary); }
.pp-crop-ratio.active { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-bg-layer-1)); }
.pp-crop-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 5px; }
.pp-crop-layer { position: absolute; inset: 0; z-index: 6; touch-action: none; user-select: none; }
.pp-crop-mask { position: absolute; background: rgba(0, 0, 0, .48); pointer-events: none; }
.pp-crop-selection { position: absolute; border: 2px solid #fff; box-shadow: 0 0 0 1px rgba(0, 0, 0, .7); cursor: move; touch-action: none; }
.pp-crop-handle { position: absolute; width: 12px; height: 12px; border-radius: 3px; border: 1.5px solid #fff; background: rgba(0, 0, 0, .52); }
.pp-crop-handle-nw { left: -7px; top: -7px; cursor: nwse-resize; }
.pp-crop-handle-n { left: calc(50% - 6px); top: -7px; cursor: ns-resize; }
.pp-crop-handle-ne { right: -7px; top: -7px; cursor: nesw-resize; }
.pp-crop-handle-e { right: -7px; top: calc(50% - 6px); cursor: ew-resize; }
.pp-crop-handle-se { right: -7px; bottom: -7px; cursor: nwse-resize; }
.pp-crop-handle-s { left: calc(50% - 6px); bottom: -7px; cursor: ns-resize; }
.pp-crop-handle-sw { left: -7px; bottom: -7px; cursor: nesw-resize; }
.pp-crop-handle-w { left: -7px; top: calc(50% - 6px); cursor: ew-resize; }
.pp-recipe-control { display: grid; gap: 4px; }
.pp-recipe-control-head { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.pp-recipe-value { font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); }
.pp-range { width: 100%; height: 22px; margin: 0; accent-color: var(--dsw-alias-brand-primary); cursor: pointer; }
.pp-dir-list { max-height: 220px; overflow: auto; padding: 4px; }
.pp-dir-row { display: block; width: 100%; padding: 7px 10px; border: 0; border-radius: 8px; background: transparent; color: inherit; font-size: 13px; text-align: left; cursor: pointer; }
.pp-dir-row:hover { background: var(--dsw-alias-bg-layer-2); }
.pp-form > .pp-section-title { margin-top: 6px; padding-top: 12px; border-top: 1px solid var(--dsw-alias-border-l1); }
.pp-form > .pp-section-title:first-child { margin-top: 0; padding-top: 0; border-top: 0; }
.pp-drawer .pp-modal-foot {
  position: sticky; bottom: -20px; z-index: 2;
  margin: 0 -20px -20px; padding: 12px 20px;
  background: var(--dsw-alias-bg-overlay);
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.pp-field { display: grid; gap: 5px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.pp-field-narrow { max-width: 140px; }
.pp-field-help { font-size: 11px; color: var(--dsw-alias-label-secondary); line-height: 1.45; }
.pp-section { display: grid; gap: 12px; }
.pp-section-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.pp-section-head h2 { margin: 0; font-size: 16px; font-weight: 650; letter-spacing: -.01em; }
.pp-section-actions { margin-left: auto; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.pp-input, .pp-select {
  height: var(--pp-control-h); padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: var(--pp-radius-control);
  background-color: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: 13px; line-height: 1.3; min-width: 0;
}
.pp-input:hover, .pp-select:hover { border-color: var(--dsw-alias-border-l2); }
.pp-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: .8; }
.pp-select {
  appearance: none; -webkit-appearance: none;
  padding-right: 30px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='m2.5 4.5 3.5 3.5 3.5-3.5' fill='none' stroke='%23888f98' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 10px center; background-size: 12px 12px;
}
.pp-select-sm {
  height: var(--pp-control-h-sm); padding: 0 26px 0 9px; font-size: 12px;
  background-position: right 8px center;
}
.pp-input:disabled, .pp-select:disabled { opacity: .55; cursor: not-allowed; }

.pp-row { display: flex; gap: 10px; align-items: flex-end; flex-wrap: wrap; }
.pp-row .pp-field { flex: 1; min-width: 96px; }
.pp-callout {
  padding: 10px 12px; border-radius: 10px; background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6;
}
.pp-form pre {
  white-space: pre-wrap; font-size: 11px; line-height: 1.55; margin: 6px 0 0;
  padding: 10px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2);
  max-height: 260px; overflow: auto;
}
.pp-checks { display: flex; gap: 14px; flex-wrap: wrap; align-items: center; }
.pp-checks label { display: inline-flex; gap: 6px; align-items: center; font-size: 13px; }

.pp-toast {
  position: fixed; right: 24px; bottom: 24px; z-index: 95; max-width: 380px;
  display: flex; gap: 10px; align-items: flex-start; padding: 12px 14px;
  background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px;
  box-shadow: 0 18px 44px rgba(0, 0, 0, .26); font-size: 13px;
  animation: pp-rise .18s ease;
}
.pp-toast[data-kind="done"] { border-left: 4px solid var(--pp-status-keep); }
.pp-toast[data-kind="paused"] { border-left: 4px solid var(--pp-status-maybe); }
.pp-toast[data-kind="failed"] { border-left: 4px solid var(--pp-status-reject); }

@keyframes pp-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
@keyframes pp-rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@keyframes pp-slide { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: none; } }

@media (max-width: 880px) {
  .pp-single-body { grid-template-columns: 1fr; }
}
@media (max-width: 720px) {
  .pp-shell { padding: 0 16px 56px; }
  .pp-header { padding: 22px 0 16px; }
  .pp-summary-top .pp-path { margin-left: 0 !important; max-width: 100%; width: 100%; }
  .pp-toolbar { position: static; padding: 9px 10px; }
  .pp-toolbar .pp-seg { flex: 1 1 100%; overflow-x: auto; }
  .pp-toolbar-end { margin-left: 0; width: 100%; }
  .pp-toolbar-field { flex: 1; }
  .pp-modal { width: calc(100vw - 24px); padding: 16px; }
  .pp-drawer { width: 100vw; padding: 16px; }
  .pp-project-wrap { position: relative; }
.pp-project-wrap .pp-project { padding-right: 18px; }
.pp-project-delete {
  position: absolute; top: 15px; right: 18px; z-index: 1;
  width: 28px; height: 28px; display: grid; place-items: center;
  padding: 0; border-radius: 8px;
  border: 1px solid transparent; background: transparent;
  color: var(--dsw-alias-label-secondary); cursor: pointer;
  opacity: 0; transition: opacity .15s ease, background-color .15s ease, color .15s ease, border-color .15s ease;
}
.pp-project-wrap:hover .pp-project-delete, .pp-project-wrap:focus-within .pp-project-delete, .pp-project-delete:focus-visible { opacity: 1; }
.pp-project-wrap:hover .pp-project-delete, .pp-project-wrap:focus-within .pp-project-delete { transform: translateY(-1px); }
.pp-project-wrap:hover .pp-chevron, .pp-project-wrap:focus-within .pp-chevron { opacity: 0; }
.pp-project-delete:hover {
  color: var(--dsw-alias-state-danger-primary, #cc4b3f);
  background: color-mix(in srgb, var(--dsw-alias-state-danger-primary, #cc4b3f) 9%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-state-danger-primary, #cc4b3f) 24%, var(--dsw-alias-border-l1));
}
.pp-project { padding: 14px; }
}
@media (max-width: 480px) {
  .pp-header-actions { width: 100%; justify-content: flex-end; }
  .pp-title { font-size: 20px; }
  .pp-summary-top { align-items: flex-start; }
  .pp-tabs { padding: 2px; }
  .pp-tab { padding: 7px 8px; font-size: 12px; }
  .pp-seg { flex: 1 1 100%; width: 100%; }
  .pp-seg button { flex: 1; padding-left: 6px !important; padding-right: 6px !important; }
  .pp-toolbar-field { width: 100%; }
  .pp-toolbar-field .pp-select { flex: 1; }
  .pp-actions .pp-button { flex: 1 1 auto; }
  .pp-overlay { padding: 0; }
  .pp-modal { width: 100vw; max-height: 100vh; border-radius: 0; }
  .pp-drawer { width: 100vw; }
}

.pp-single-visual { display: grid; gap: 10px; align-content: start; min-width: 0; }
.pp-crop-panel {
  display: grid; gap: 10px; padding: 12px 14px;
  border-radius: 14px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.pp-crop-panel-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.pp-crop-panel-head strong { font-size: 13px; font-weight: 650; }
.pp-crop-panel-head .pp-muted { font-size: 11px; text-align: right; }
.pp-crop-angle { display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.pp-crop-angle > span:first-child { width: 34px; flex: none; }
.pp-crop-angle-range { flex: 1; min-width: 80px; height: 22px; accent-color: var(--dsw-alias-brand-primary); cursor: pointer; }
.pp-crop-angle-value { width: 44px; flex: none; text-align: right; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); }
.pp-crop-ratios { display: flex; align-items: stretch; gap: 6px; overflow-x: auto; padding: 2px 1px 4px; scrollbar-width: thin; }
.pp-crop-ratio {
  flex: 0 0 56px; min-height: 52px; display: grid; place-items: center; align-content: center; gap: 4px;
  padding: 5px 2px; border-radius: 9px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
  font-size: 10px; line-height: 1.2; cursor: pointer;
}
.pp-crop-ratio:hover { border-color: var(--dsw-alias-border-l2); color: var(--dsw-alias-label-primary); }
.pp-crop-ratio.active { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-layer-1)); }
.pp-crop-ratio-icon { display: block; width: 24px; height: 17px; border: 1.5px solid currentColor; border-radius: 2px; }
.pp-crop-ratio-icon[data-ratio="4:3"] { width: 23px; height: 17px; }
.pp-crop-ratio-icon[data-ratio="5:4"] { width: 21px; height: 17px; }
.pp-crop-ratio-icon[data-ratio="1:1"] { width: 18px; height: 18px; }
.pp-crop-ratio-icon[data-ratio="16:9"] { width: 25px; height: 14px; }
.pp-crop-ratio-icon[data-ratio="16:10"] { width: 24px; height: 15px; }
.pp-crop-ratio-icon[data-ratio="3:2"] { width: 24px; height: 16px; }
.pp-crop-ratio-icon[data-ratio="original"] { width: 24px; height: 17px; border-width: 2px; }
.pp-crop-ratio-icon-free { border-style: dashed; border-radius: 3px; }
.pp-crop-actions { display: flex; align-items: stretch; justify-content: flex-end; gap: 8px; flex-wrap: wrap; padding-top: 2px; }
.pp-crop-action {
  min-width: 64px; min-height: 48px; display: grid; place-items: center; align-content: center; gap: 3px;
  padding: 4px 8px; border-radius: 9px; border: 1px solid transparent;
  background: transparent; color: var(--dsw-alias-label-secondary);
  font-size: 10px; line-height: 1.2; cursor: pointer;
}
.pp-crop-action:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.pp-crop-action:disabled { opacity: .4; cursor: not-allowed; }
.pp-crop-action-primary { color: var(--dsw-alias-label-primary-foreground); background: var(--dsw-alias-button-primary-fill); border-color: transparent; }
.pp-crop-action-primary:hover { color: var(--dsw-alias-label-primary-foreground); filter: brightness(1.03); }
.pp-crop-action-glyph { font-size: 18px; line-height: 1; }
.pp-crop-thirds { position: absolute; inset: 0; pointer-events: none; }
.pp-crop-thirds span { position: absolute; background: rgba(255, 255, 255, .7); box-shadow: 0 0 2px rgba(0, 0, 0, .5); }
.pp-crop-thirds .v { top: 0; bottom: 0; width: 1px; }
.pp-crop-thirds .h { left: 0; right: 0; height: 1px; }

.pp-stage-cropping img { max-height: 52vh; }
.pp-stage-cropping { min-height: 260px; padding: 10px; }

.pp-focus-bar {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  position: sticky; top: 8px; z-index: 20; margin-bottom: 10px;
  padding: 8px 12px; border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 92%, transparent);
  backdrop-filter: blur(12px);
}
.pp-focus-name { font-size: 14px; font-weight: 650; }
.pp-focus-bar .pp-muted { font-size: 11px; }
.pp-detail-focused .pp-single { gap: 8px; }
.pp-crop-panel { position: sticky; bottom: 10px; z-index: 9; box-shadow: 0 10px 30px rgba(0, 0, 0, .12); }

.pp-crop-handle {
  width: 28px; height: 28px; padding: 0; border: 0; background: transparent;
}
.pp-crop-handle::after {
  content: ''; position: absolute; inset: 8px; width: 12px; height: 12px;
  border-radius: 3px; border: 1.5px solid #fff; background: rgba(0, 0, 0, .52);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, .35);
}
.pp-crop-handle-nw { left: -14px; top: -14px; cursor: nwse-resize; }
.pp-crop-handle-n { left: calc(50% - 14px); top: -14px; cursor: ns-resize; }
.pp-crop-handle-ne { right: -14px; top: -14px; cursor: nesw-resize; }
.pp-crop-handle-e { right: -14px; top: calc(50% - 14px); cursor: ew-resize; }
.pp-crop-handle-se { right: -14px; bottom: -14px; cursor: nwse-resize; }
.pp-crop-handle-s { left: calc(50% - 14px); bottom: -14px; cursor: ns-resize; }
.pp-crop-handle-sw { left: -14px; bottom: -14px; cursor: nesw-resize; }
.pp-crop-handle-w { left: -14px; top: calc(50% - 14px); cursor: ew-resize; }
.pp-crop-handle:focus-visible, .pp-crop-selection:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px;
}
.pp-crop-ratios { scroll-snap-type: x proximity; overscroll-behavior-x: contain; }
.pp-crop-ratio { scroll-snap-align: start; }
.pp-crop-ratio:last-child { margin-right: 1px; }


.pp-view-tabs { display: flex; gap: 4px; margin: 10px 0 12px; padding: 3px; width: fit-content; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); }
.pp-view-tabs button { border: 0; background: transparent; padding: 6px 14px; border-radius: 999px; cursor: pointer; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.pp-view-tabs button.active { background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); box-shadow: 0 1px 2px rgba(0, 0, 0, .1); }
.pp-global-wall { display: grid; gap: 12px; }
.pp-global-toolbar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.pp-project-picker { position: relative; font-size: 12px; }
.pp-project-picker > summary { cursor: pointer; padding: 5px 9px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); list-style: none; }
.pp-project-picker > summary::-webkit-details-marker { display: none; }
.pp-project-picker-menu { position: absolute; top: calc(100% + 4px); left: 0; z-index: 30; width: 260px; max-width: calc(100vw - 40px); max-height: 280px; overflow: auto; padding: 7px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-overlay); box-shadow: 0 12px 30px rgba(0, 0, 0, .2); }
.pp-project-picker-menu label { display: flex; align-items: center; gap: 7px; min-width: 0; padding: 5px 6px; border-radius: 6px; cursor: pointer; }
.pp-project-picker-menu label:hover { background: var(--dsw-alias-bg-layer-2); }
.pp-project-option { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp-project-picker-all { border-bottom: 1px solid var(--dsw-alias-border-l1); margin-bottom: 4px; font-weight: 600; }
.pp-filter-chips { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
.pp-filter-label { width: 42px; flex: none; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.pp-filter-chip { border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); border-radius: 999px; padding: 4px 9px; font-size: 11px; cursor: pointer; }
.pp-filter-chip:hover { border-color: var(--dsw-alias-border-l2); color: var(--dsw-alias-label-primary); }
.pp-filter-chip.active { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-bg-layer-1)); }
.pp-global-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.pp-global-project { position: absolute; right: 8px; top: 8px; max-width: calc(100% - 50px); padding: 2px 7px; border-radius: 999px; background: rgba(0, 0, 0, .62); color: #fff; font-size: 10px; line-height: 1.5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; backdrop-filter: blur(4px); }
.pp-global-lightbox { display: grid; gap: 10px; }
.pp-global-lightbox img { display: block; max-width: 100%; max-height: 62vh; margin: 0 auto; object-fit: contain; border-radius: 8px; }
.pp-ai-runs { padding: 0; }
.pp-ai-runs > summary { padding: 10px 12px; cursor: pointer; }
.pp-ai-runs-body { display: grid; gap: 7px; padding: 0 12px 12px; }
.pp-ai-run-row { padding: 8px 9px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); }
.pp-ai-run-main { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; font-size: 12px; }
.pp-ai-run-stats { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 4px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.pp-export-projects { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
.pp-export-summary { display: grid; gap: 4px; padding: 8px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); }

.pp-export-fields { display: grid; grid-template-columns: max-content minmax(0, 1fr); column-gap: 10px; row-gap: 8px; align-items: center; }
.pp-export-label { font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; line-height: 1.35; }
.pp-option-group { display: inline-grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 8px 14px; align-items: center; width: max-content; max-width: 100%; }
.pp-option-group-wrap { display: grid; grid-template-columns: repeat(auto-fit, 96px); grid-auto-flow: row; width: auto; }
.pp-export-fields .pp-option { width: 96px; }
.pp-export-fields .pp-option-group-span { grid-column: 2 / -1; }
.pp-export-fields .pp-option-group-span .pp-option { width: auto; }
.pp-option-group-primary { grid-auto-columns: 96px; width: max-content; }
.pp-option-group-scene .pp-option, .pp-option-group-primary .pp-option { width: 96px; }
.pp-option { display: inline-flex; align-items: center; gap: 5px; min-width: 0; padding: 0; border: 0; border-radius: 0; background: transparent; color: var(--dsw-alias-label-primary); font-size: 13px; cursor: pointer; }
.pp-option:hover { color: var(--dsw-alias-brand-primary); }
.pp-option:has(input:disabled) { opacity: .5; cursor: not-allowed; }
.pp-option input { margin: 0; accent-color: var(--dsw-alias-brand-primary); }

.pp-export-progress { display: grid; gap: 5px; padding: 8px 0 2px; }
.pp-export-progress-head { display: flex; justify-content: space-between; gap: 10px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.pp-export-progress .pp-progress-track { height: 7px; }
.pp-export-progress .pp-progress-fill { transition: width .12s linear; }

.pp-curve-section { display: grid; gap: 8px; margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-l1); }
.pp-section-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.pp-curve-editor { display: grid; gap: 7px; }
.pp-curve-head { display: flex; align-items: center; gap: 8px; }
.pp-curve-reset-row { display: flex; justify-content: flex-end; gap: 2px; margin-top: -4px; }
.pp-curve-graph { width: min(100%, 220px); max-width: 220px; margin: 0 auto; aspect-ratio: 1 / 1; height: auto; display: block; touch-action: none; cursor: crosshair; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-2); overflow: hidden; touch-action: none; }
.pp-curve-bg { fill: transparent; }
.pp-curve-grid { stroke: var(--dsw-alias-label-secondary); stroke-opacity: .45; stroke-width: .45; stroke-dasharray: 2.2 2.2; }
.pp-curve-diagonal { stroke: var(--dsw-alias-border-l2); stroke-width: .35; }
.pp-curve-line { fill: none; stroke: var(--pp-curve-accent, var(--dsw-alias-brand-primary)); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.pp-curve-point { fill: var(--dsw-alias-bg-layer-1); stroke: var(--pp-curve-accent, var(--dsw-alias-brand-primary)); stroke-width: 1.4; vector-effect: non-scaling-stroke; cursor: grab; }
.pp-curve-point:active { cursor: grabbing; }
.pp-curve-hint { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.pp-curve-preset-block { display: grid; gap: 5px; }
.pp-chip-button { cursor: pointer; }
.pp-style-preset-list { display: grid; gap: 4px; }
.pp-style-preset-row { display: flex; align-items: center; gap: 6px; }
.pp-style-preset-apply { flex: 1; min-width: 0; display: flex; align-items: baseline; gap: 7px; padding: 6px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); text-align: left; cursor: pointer; }
.pp-style-preset-apply:hover { border-color: var(--dsw-alias-brand-primary); }
.pp-style-preset-apply strong { font-size: 12px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp-style-preset-apply span { margin-left: auto; font-size: 10px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.pp-style-dialog { display: grid; gap: 10px; }
.pp-check-line { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--dsw-alias-label-primary); cursor: pointer; }
.pp-check-line input { accent-color: var(--dsw-alias-brand-primary); }
.pp-preset-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 6px; }
.pp-preset-card { display: grid; gap: 3px; min-width: 0; padding: 4px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); text-align: left; cursor: pointer; }
.pp-preset-card:hover { border-color: var(--dsw-alias-brand-primary); }
.pp-preset-thumb { display: block; width: 100%; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 4px; background: var(--dsw-alias-bg-layer-2); }
.pp-preset-thumb-empty { background: linear-gradient(135deg, var(--dsw-alias-bg-layer-2), var(--dsw-alias-bg-layer-3)); }
.pp-preset-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 10px; line-height: 1.4; }
.pp-preset-badge { font-size: 9px; color: var(--dsw-alias-label-secondary); }
.pp-preset-card-wrap { display: grid; gap: 2px; }
.pp-preset-card-wrap .pp-button { min-height: 0; padding: 2px 4px; font-size: 10px; }
.pp-single-panel { align-content: start; }
.pp-edit-group { display: grid; gap: 12px; min-height: 0; }
.pp-edit-group .pp-recipe-editor-grid { margin-top: 0; }
.pp-edit-group .pp-curve-section { margin-top: 0; padding-top: 0; border-top: 0; }
.pp-edit-footer { position: sticky; bottom: -16px; z-index: 2; display: grid; gap: 8px; margin: 4px -16px -16px; padding: 10px 16px 16px; background: var(--dsw-alias-bg-overlay); border-top: 1px solid var(--dsw-alias-border-l1); }
.pp-edit-footer .pp-recipe-actions { margin-top: 0; }
.pp-curve-channels { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 2px; padding: 3px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: var(--dsw-alias-bg-layer-2); }
.pp-curve-channel { min-width: 0; display: flex; align-items: center; justify-content: center; gap: 4px; padding: 7px 3px; border: 0; border-radius: 7px; background: transparent; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.2; white-space: nowrap; cursor: pointer; }
.pp-curve-channel:hover { color: var(--dsw-alias-label-primary); }
.pp-curve-channel[aria-selected="true"] { background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); box-shadow: 0 1px 2px rgba(0, 0, 0, .12); }
.pp-channel-dot { width: 9px; height: 9px; flex: none; border-radius: 50%; box-shadow: 0 0 0 1px color-mix(in srgb, var(--dsw-alias-border-l2) 65%, transparent); }
.pp-channel-dot-rgb { background: conic-gradient(var(--pp-status-reject), var(--dsw-alias-brand-primary), var(--pp-status-keep), var(--pp-status-reject)); }
.pp-channel-dot-red { background: var(--pp-status-reject); }
.pp-channel-dot-green { background: var(--pp-status-keep); }
.pp-channel-dot-blue { background: var(--dsw-alias-brand-primary); }
.pp-channel-dot-luma { background: linear-gradient(135deg, var(--dsw-alias-label-primary), var(--dsw-alias-label-secondary)); }
.pp-score-notice { padding: 8px 10px; border-radius: 8px; background: color-mix(in srgb, var(--pp-status-keep) 9%, var(--dsw-alias-bg-layer-1)); color: var(--dsw-alias-label-primary); font-size: 12px; }
.pp-subject { font-size: 15px; font-weight: 650; line-height: 1.4; color: var(--dsw-alias-label-primary); }
.pp-caption { font-size: 12px; line-height: 1.65; color: var(--dsw-alias-label-secondary); }

@media (prefers-reduced-motion: reduce) {
  .pp-page *, .pp-page *::before, .pp-page *::after {
    animation: none !important; transition: none !important;
  }
}
`;
function installStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("dsh-photo-picker-styles") !== null) return;
  const style = document.createElement("style");
  style.id = "dsh-photo-picker-styles";
  style.textContent = STYLES;
  document.head.appendChild(style);
}

// plugin/src/client/virtual.js
var TILE_GAP = 10;
var TILE_MIN = 158;
var TILE_MIN_NARROW = 128;
function computeColumns(width, minTile = TILE_MIN, gap = TILE_GAP) {
  const available = Number(width);
  if (!Number.isFinite(available) || available <= 0) return 1;
  return Math.max(1, Math.floor((available + gap) / (minTile + gap)));
}
function computeRowHeight(width, columns, gap = TILE_GAP) {
  if (!Number.isFinite(width) || width <= 0 || columns <= 0) return 0;
  const tileWidth = (width - gap * (columns - 1)) / columns;
  return Math.max(0, tileWidth + gap);
}
function computeVisibleRows({
  scrollTop,
  wallTop,
  rowHeight,
  totalRows,
  viewportHeight,
  overscan = 2
}) {
  if (!Number.isFinite(rowHeight) || rowHeight <= 0 || totalRows <= 0) {
    return { start: 0, end: 0 };
  }
  const first = Math.floor((Number(scrollTop) - Number(wallTop)) / rowHeight);
  const visible = Math.ceil(Math.max(0, Number(viewportHeight)) / rowHeight);
  const start = Math.min(totalRows, Math.max(0, first - overscan));
  const end = Math.min(totalRows, Math.max(0, first) + visible + overscan);
  return { start, end: Math.max(start, end) };
}

// plugin/src/client/crop.js
var CROP_RATIOS = [
  { id: "free", value: null },
  { id: "original", value: null },
  { id: "4:3", value: 4 / 3 },
  { id: "5:4", value: 5 / 4 },
  { id: "1:1", value: 1 },
  { id: "16:9", value: 16 / 9 },
  { id: "16:10", value: 16 / 10 },
  { id: "3:2", value: 3 / 2 }
];
var MIN_SIZE = 0.05;
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
function normalizeSize(crop) {
  const width = clamp(Number(crop.width) || 0, MIN_SIZE, 1);
  const height = clamp(Number(crop.height) || 0, MIN_SIZE, 1);
  const left = clamp(Number(crop.left) || 0, 0, 1 - width);
  const top = clamp(Number(crop.top) || 0, 0, 1 - height);
  return { left, top, width, height };
}
function normalizeCrop(crop) {
  return normalizeSize(crop ?? { left: 0, top: 0, width: 1, height: 1 });
}
function isRotatedOrientation(orientation) {
  if (typeof orientation === "number") return orientation >= 5 && orientation <= 8;
  if (typeof orientation === "string") return /rotate\s*(90|270)(?!\d)/i.test(orientation);
  return false;
}
function frameAspectOf(width, height, orientation) {
  if (!(width > 0) || !(height > 0)) return 1;
  return isRotatedOrientation(orientation) ? height / width : width / height;
}
function orientedAspect(longShort, frameAspect, swapped = false) {
  let aspect = frameAspect >= 1 ? longShort : 1 / longShort;
  if (swapped) aspect = 1 / aspect;
  return aspect;
}
function fitAspect(crop, frameAspect, aspect) {
  const current = normalizeCrop(crop);
  if (aspect === null || aspect === void 0 || !(aspect > 0) || !(frameAspect > 0)) return current;
  const centerX = current.left + current.width / 2;
  const centerY = current.top + current.height / 2;
  const ratio = aspect / frameAspect;
  let width = Math.min(2 * Math.min(centerX, 1 - centerX), 2 * Math.min(centerY, 1 - centerY) * ratio);
  let height = width / ratio;
  if (width < MIN_SIZE) {
    width = MIN_SIZE;
    height = width / ratio;
  }
  if (height < MIN_SIZE) {
    height = MIN_SIZE;
    width = height * ratio;
  }
  if (width > 1) {
    width = 1;
    height = width / ratio;
  }
  if (height > 1) {
    height = 1;
    width = height * ratio;
  }
  return normalizeCrop({
    left: centerX - width / 2,
    top: centerY - height / 2,
    width,
    height
  });
}
function moveCrop(crop, dx, dy) {
  const current = normalizeCrop(crop);
  return normalizeCrop({
    ...current,
    left: current.left + dx,
    top: current.top + dy
  });
}
function fitLocked(crop, handle, dx, dy, frameAspect, aspect) {
  const current = normalizeCrop(crop);
  const ratio = aspect / frameAspect;
  const west = handle.includes("w");
  const east = handle.includes("e");
  const north = handle.includes("n");
  const south = handle.includes("s");
  const centerX = current.left + current.width / 2;
  const centerY = current.top + current.height / 2;
  const minHeight = Math.max(MIN_SIZE, MIN_SIZE / ratio);
  const minWidth = minHeight * ratio;
  if ((west || east) && (north || south)) {
    const maxWidth = east ? 1 - current.left : current.left + current.width;
    const maxHeight2 = south ? 1 - current.top : current.top + current.height;
    let width2 = clamp(current.width + (east ? dx : -dx), minWidth, Math.min(maxWidth, maxHeight2 * ratio));
    let height2 = width2 / ratio;
    if (height2 > maxHeight2) {
      height2 = maxHeight2;
      width2 = height2 * ratio;
    }
    if (width2 > maxWidth) {
      width2 = maxWidth;
      height2 = width2 / ratio;
    }
    const left = east ? current.left : current.left + current.width - width2;
    const top = south ? current.top : current.top + current.height - height2;
    return normalizeCrop({ left, top, width: width2, height: height2 });
  }
  if (west || east) {
    const maxWidth = east ? 1 - current.left : current.left + current.width;
    const maxByCenter2 = 2 * Math.min(centerY, 1 - centerY) * ratio;
    const width2 = clamp(current.width + (east ? dx : -dx), minWidth, Math.min(maxWidth, maxByCenter2));
    const height2 = width2 / ratio;
    return normalizeCrop({
      left: east ? current.left : current.left + current.width - width2,
      top: centerY - height2 / 2,
      width: width2,
      height: height2
    });
  }
  const maxHeight = south ? 1 - current.top : current.top + current.height;
  const maxByCenter = 2 * Math.min(centerX, 1 - centerX) / ratio;
  const height = clamp(current.height + (south ? dy : -dy), minHeight, Math.min(maxHeight, maxByCenter));
  const width = height * ratio;
  return normalizeCrop({
    left: centerX - width / 2,
    top: south ? current.top : current.top + current.height - height,
    width,
    height
  });
}
function resizeCrop(crop, handle, dx, dy, frameAspect, aspect) {
  if (handle === "move") return moveCrop(crop, dx, dy);
  if (aspect !== null && aspect !== void 0 && aspect > 0 && frameAspect > 0) {
    return fitLocked(crop, handle, dx, dy, frameAspect, aspect);
  }
  const current = normalizeCrop(crop);
  let left = current.left;
  let top = current.top;
  let right = current.left + current.width;
  let bottom = current.top + current.height;
  if (handle.includes("w")) left = clamp(left + dx, 0, right - MIN_SIZE);
  if (handle.includes("e")) right = clamp(right + dx, left + MIN_SIZE, 1);
  if (handle.includes("n")) top = clamp(top + dy, 0, bottom - MIN_SIZE);
  if (handle.includes("s")) bottom = clamp(bottom + dy, top + MIN_SIZE, 1);
  return normalizeCrop({ left, top, width: right - left, height: bottom - top });
}

// plugin/src/shared/curves.js
var CURVE_CHANNELS = ["master", "r", "g", "b", "luma"];
var MAX_CURVE_POINTS = 16;
var DEFAULT_CURVE_POINTS = [[0, 0], [1, 1]];
var clamp01 = (value) => Math.min(1, Math.max(0, value));
var round4 = (value) => Math.round(value * 1e4) / 1e4;
var pointOf = (point) => {
  if (Array.isArray(point)) return { x: Number(point[0]), y: Number(point[1]) };
  if (point && typeof point === "object") return { x: Number(point.x), y: Number(point.y) };
  return { x: NaN, y: NaN };
};
var identity = () => DEFAULT_CURVE_POINTS.map((point) => [...point]);
function evenlyTrim(points, maxPoints) {
  if (points.length <= maxPoints) return points;
  const picked = [];
  for (let index = 0; index < maxPoints; index++) {
    const at = Math.round(index * (points.length - 1) / (maxPoints - 1));
    picked.push(points[at]);
  }
  return picked;
}
function normalizeCurve(input, { maxPoints = MAX_CURVE_POINTS } = {}) {
  if (!Array.isArray(input)) return identity();
  const points = input.map(pointOf).filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y)).map((point) => ({ x: round4(clamp01(point.x)), y: round4(clamp01(point.y)) })).sort((a, b) => a.x - b.x);
  const deduped = [];
  for (const point of points) {
    const last = deduped[deduped.length - 1];
    if (last !== void 0 && Math.abs(last.x - point.x) < 1e-6) deduped[deduped.length - 1] = point;
    else deduped.push(point);
  }
  const withEndpoints = deduped.filter((point) => point.x > 1e-6 && point.x < 1 - 1e-6).map((point) => [point.x, point.y]);
  return evenlyTrim([[0, 0], ...withEndpoints, [1, 1]], maxPoints);
}
function isIdentityCurve(input) {
  const points = normalizeCurve(input);
  return points.length === 2 && Math.abs(points[0][0]) < 1e-6 && Math.abs(points[0][1]) < 1e-6 && Math.abs(points[1][0] - 1) < 1e-6 && Math.abs(points[1][1] - 1) < 1e-6;
}
function normalizeCurves(input) {
  const source = input && typeof input === "object" ? input : {};
  const curves = {};
  for (const channel of CURVE_CHANNELS) curves[channel] = normalizeCurve(source[channel]);
  return curves;
}
function isIdentityCurves(input) {
  if (input === null || input === void 0) return true;
  if (typeof input !== "object") return true;
  return CURVE_CHANNELS.every((channel) => isIdentityCurve(input[channel]));
}
function slopesFor(points) {
  const delta = [];
  const slope = [];
  for (let index = 0; index < points.length - 1; index++) {
    const dx = points[index + 1][0] - points[index][0];
    delta.push(dx === 0 ? 0 : (points[index + 1][1] - points[index][1]) / dx);
  }
  slope[0] = delta[0] ?? 0;
  for (let index = 1; index < points.length - 1; index++) {
    const before = delta[index - 1];
    const after = delta[index];
    if (before * after <= 0) slope[index] = 0;
    else slope[index] = (before + after) / 2;
  }
  slope[points.length - 1] = delta[delta.length - 1] ?? 0;
  for (let index = 0; index < delta.length; index++) {
    if (delta[index] === 0) {
      slope[index] = 0;
      slope[index + 1] = 0;
      continue;
    }
    const a = slope[index] / delta[index];
    const b = slope[index + 1] / delta[index];
    const magnitude = Math.hypot(a, b);
    if (magnitude > 3) {
      slope[index] = 3 * a / magnitude * delta[index];
      slope[index + 1] = 3 * b / magnitude * delta[index];
    }
  }
  return { delta, slope };
}
function sampleCurve(input, x) {
  const points = normalizeCurve(input);
  const at = clamp01(Number.isFinite(x) ? x : 0);
  if (at <= 0) return 0;
  if (at >= 1) return 1;
  let index = 0;
  while (index < points.length - 2 && at > points[index + 1][0]) index += 1;
  const [x0, y0] = points[index];
  const [x1, y1] = points[index + 1];
  const { slope } = slopesFor(points);
  const width = x1 - x0;
  if (width <= 0) return y1;
  const t = (at - x0) / width;
  const t2 = t * t;
  const t3 = t2 * t;
  return round4((2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * width * slope[index] + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * width * slope[index + 1]);
}
function curvePath(input) {
  const points = normalizeCurve(input);
  const commands = [];
  for (let index = 0; index <= 100; index++) {
    const x = index / 100;
    const y = sampleCurve(points, x);
    commands.push(`${index === 0 ? "M" : "L"}${round4(x * 100)},${round4((1 - y) * 100)}`);
  }
  return commands.join(" ");
}

// plugin/src/client/curve-presets.js
var identity2 = [[0, 0], [1, 1]];
var make = (master, r = identity2, g = identity2, b = identity2) => normalizeCurves({ master, r, g, b });
var BUILTIN_CURVE_PRESETS = [
  {
    id: "soft-contrast",
    nameKey: "curvePresetSoftContrast",
    descriptionKey: "curvePresetSoftContrastHint",
    curves: make([[0, 0], [0.25, 0.22], [0.5, 0.5], [0.75, 0.78], [1, 1]])
  },
  {
    id: "strong-contrast",
    nameKey: "curvePresetStrongContrast",
    descriptionKey: "curvePresetStrongContrastHint",
    curves: make([[0, 0], [0.25, 0.16], [0.5, 0.5], [0.75, 0.84], [1, 1]])
  },
  {
    id: "shadow-lift",
    nameKey: "curvePresetShadowLift",
    descriptionKey: "curvePresetShadowLiftHint",
    curves: make([[0, 0], [0.15, 0.26], [0.5, 0.56], [1, 1]])
  },
  {
    id: "highlight-rolloff",
    nameKey: "curvePresetHighlightRolloff",
    descriptionKey: "curvePresetHighlightRolloffHint",
    curves: make([[0, 0], [0.5, 0.52], [0.8, 0.72], [1, 1]])
  },
  {
    id: "matte-fade",
    nameKey: "curvePresetMatteFade",
    descriptionKey: "curvePresetMatteFadeHint",
    curves: make([[0, 0], [0.12, 0.18], [0.5, 0.5], [0.88, 0.82], [1, 1]])
  },
  {
    id: "warm-film",
    nameKey: "curvePresetWarmFilm",
    descriptionKey: "curvePresetWarmFilmHint",
    curves: make(
      [[0, 0], [1, 1]],
      [[0, 0], [0.5, 0.54], [1, 1]],
      [[0, 0], [1, 1]],
      [[0, 0], [0.5, 0.47], [1, 1]]
    )
  },
  {
    id: "cool-cinema",
    nameKey: "curvePresetCoolCinema",
    descriptionKey: "curvePresetCoolCinemaHint",
    curves: make(
      [[0, 0], [1, 1]],
      [[0, 0], [0.5, 0.46], [1, 1]],
      [[0, 0], [1, 1]],
      [[0, 0], [0.5, 0.54], [1, 1]]
    )
  }
];

// plugin/src/client/ui.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function Button({
  variant = "secondary",
  size = "md",
  className = "",
  ...props
}) {
  const classes = [
    "pp-button",
    variant !== "secondary" ? `pp-button-${variant}` : "",
    size === "sm" ? "pp-button-sm" : "",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: classes, ...props });
}
function BackButton({ label, onClick }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "pp-back", onClick, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.5 3.5 6 8l4.5 4.5", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round", strokeLinejoin: "round" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })
  ] });
}
function CloseButton({ label, onClick }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "pp-close", "aria-label": label, title: label, onClick, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m4 4 8 8M12 4l-8 8", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round" }) }) });
}
function Segmented({ label, items, value, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pp-seg", role: "group", "aria-label": label, children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      className: value === item.value ? "active" : "",
      "aria-pressed": value === item.value,
      onClick: () => onChange(item.value),
      children: item.label
    },
    item.value
  )) });
}
function Tabs({ label, items, value, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pp-tabs", role: "tablist", "aria-label": label, children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      role: "tab",
      className: "pp-tab",
      "aria-selected": value === item.value,
      disabled: item.disabled === true,
      title: item.title,
      onClick: () => {
        if (item.disabled !== true) onChange(item.value);
      },
      children: item.label
    },
    item.value
  )) });
}
function Field({ label, help, children, className = "", as = "label" }) {
  const Tag = as;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, { className: `pp-field ${className}`.trim(), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
    children,
    help !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pp-field-help", children: help })
  ] });
}
function Input(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "pp-input", ...props });
}
function StateCard({ kind, title, message, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `pp-state pp-state-${kind}`, role: kind === "error" ? "alert" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pp-state-icon", "aria-hidden": "true", children: kind === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pp-spinner" }) : kind === "error" ? "!" : "\u2014" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "pp-state-copy", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
      message !== void 0 && message !== null && message !== "" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: message })
    ] }),
    action
  ] });
}
function Card({ className = "", children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `pp-card ${className}`.trim(), ...props, children });
}
function ModalShell({ title, closeLabel, onClose, children, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pp-overlay", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `pp-modal ${className}`.trim(), onClick: (event) => event.stopPropagation(), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pp-modal-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseButton, { label: closeLabel, onClick: onClose })
    ] }),
    children
  ] }) });
}
function DrawerShell({ title, closeLabel, onClose, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pp-drawer-scrim", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pp-drawer", onClick: (event) => event.stopPropagation(), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pp-modal-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseButton, { label: closeLabel, onClick: onClose })
    ] }),
    children
  ] }) });
}
function ActionBar({ children, end = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `pp-actions${end ? " pp-actions-right" : ""}`, children });
}

// plugin/src/client/index.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var NS = "photoPicker";
var PANEL_ID = "photo-picker";
var SMB_ENABLED = false;
async function api(path, init) {
  const response = await fetch(path, {
    headers: { "content-type": "application/json" },
    ...init
  });
  if (!response.ok) {
    const body = await response.json().catch(() => void 0);
    throw new Error(body?.error?.message ?? response.statusText);
  }
  return response.json();
}
function statusLabel(t, status) {
  if (status === "created") return t("statusCreated");
  if (status === "scanned") return t("statusScanned");
  if (status === "preprocessed") return t("statusPreprocessed");
  if (status === "gridded") return t("statusGridded");
  if (status === "scored") return t("statusScored");
  if (status === "paused") return t("statusPaused");
  if (status === "failed") return t("statusFailed");
  return status;
}
function stageLabel(t, stage) {
  const keys = {
    scan: "stageScan",
    preprocess: "stagePreprocess",
    grid: "stageGrid",
    rank: "stageRank",
    score: "stageScore"
  };
  return keys[stage] === void 0 ? stage : t(keys[stage]);
}
var VERDICT_KEYS = { keep: "verdictKeep", maybe: "verdictMaybe", reject: "verdictReject" };
var STATE_KEYS = {
  ok: "stateOk",
  candidate: "stateCandidate",
  unreadable: "stateUnreadable",
  filtered_dup: "stateFilteredDup",
  filtered_blur: "stateFilteredBlur",
  filtered_exposure: "stateFilteredExposure",
  filtered_small: "stateFilteredSmall",
  grid_selected: "stateGridSelected",
  grid_rejected: "stateGridRejected",
  grid_error: "stateGridError",
  scored: "stateScored",
  score_failed: "stateScoreFailed"
};
var RUN_STATUS_KEYS = {
  pending: "runPending",
  running: "runRunning",
  paused: "runPaused",
  done: "runDone",
  failed: "runFailed",
  cancelled: "runCancelled"
};
var STAT_KEYS = [
  ["photos", "statPhotos"],
  ["skipped", "statSkipped"],
  ["errors", "statErrors"],
  ["selected", "statSelected"],
  ["rejected", "statRejected"],
  ["failed", "statFailed"],
  ["groups", "statGroups"],
  ["kept", "statKept"],
  ["scored", "statScored"],
  ["done", "statDone"]
];
var PHASE_KEYS = {
  start: "phaseStart",
  done: "phaseDone",
  derive: "phaseDerive",
  filter: "phaseFilter",
  group: "phaseGroup"
};
function verdictLabel(t, verdict) {
  if (verdict === null || verdict === void 0) return "\u2014";
  return VERDICT_KEYS[verdict] === void 0 ? verdict : t(VERDICT_KEYS[verdict]);
}
var SCENE_KEYS = {
  portrait: "scenePortrait",
  landscape: "sceneLandscape",
  architecture: "sceneArchitecture",
  street: "sceneStreet",
  event: "sceneEvent",
  flower: "sceneFlower",
  wildlife: "sceneWildlife",
  sculpture: "sceneSculpture",
  other: "sceneOther"
};
function sceneLabel(t, scene) {
  return SCENE_KEYS[scene] === void 0 ? scene : t(SCENE_KEYS[scene]);
}
function stateLabel(t, state) {
  return STATE_KEYS[state] === void 0 ? state : t(STATE_KEYS[state]);
}
function runStatusLabel(t, status) {
  return RUN_STATUS_KEYS[status] === void 0 ? status : t(RUN_STATUS_KEYS[status]);
}
function phaseLabel(t, phase) {
  return PHASE_KEYS[phase] === void 0 ? phase : t(PHASE_KEYS[phase]);
}
function formatDurationShort(t, ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1e3));
  if (totalSeconds < 60) return `${totalSeconds}${t("secondsShort")}`;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}${t("minutesShort")} ${seconds}${t("secondsShort")}`;
}
function summarizeStats(t, stats) {
  if (stats === null || stats === void 0) return "";
  const parts = [];
  for (const [key, labelKey] of STAT_KEYS) {
    if (typeof stats[key] === "number") parts.push(`${t(labelKey)} ${stats[key]}`);
  }
  if (typeof stats.durationMs === "number") parts.push(`${Math.round(stats.durationMs / 1e3)}${t("secondsShort")}`);
  return parts.join(" \xB7 ");
}
function estimateExportMs(preview) {
  const total = Number(preview?.total ?? 0);
  if (!Number.isFinite(total) || total <= 0) return null;
  const bytes = Math.max(0, Number(preview?.totalBytes ?? 0));
  const edited = Math.max(0, Number(preview?.editedCount ?? 0));
  const estimated = 900 + total * 35 + bytes / (12 * 1024 * 1024) * 1e3 + edited * 250;
  return Math.min(9e4, Math.max(1200, estimated));
}
function useVirtualExportProgress(active, preview) {
  const [progress, setProgress] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    if (!active) {
      setProgress(0);
      return;
    }
    const startedAt = Date.now();
    const estimated = estimateExportMs(preview);
    const update = () => {
      const elapsed = Date.now() - startedAt;
      if (estimated !== null) {
        setProgress(Math.min(0.96, elapsed / estimated * 0.96));
        return;
      }
      const slowStart = 1800;
      const next = elapsed <= slowStart ? elapsed / slowStart * (1 / 3) : 1 / 3 + (0.96 - 1 / 3) * (1 - Math.exp(-(elapsed - slowStart) / 12e3));
      setProgress(Math.min(0.96, next));
    };
    update();
    const timer = setInterval(update, 100);
    return () => clearInterval(timer);
  }, [active, preview]);
  return progress;
}
function ExportProgress({ t, progress }) {
  const percent = Math.max(0, Math.min(99, Math.round(progress * 100)));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-export-progress", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-export-progress-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("exportInProgress") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
        percent,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-progress-track", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": percent, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-progress-fill", style: { width: `${percent}%` } }) })
  ] });
}
function RunHistoryRow({ t, stage, status, costCny, meta, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-run-row", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-run-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-dot", "data-status": status, "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: stage }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-pill", children: runStatusLabel(t, status) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip pp-run-cost", children: [
        "\xA5",
        Number(costCny ?? 0).toFixed(4)
      ] })
    ] }),
    meta !== null && meta !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-run-meta", children: meta }),
    children
  ] });
}
function CreateForm({ t, onCreated, onCancel }) {
  const [sourceKind, setSourceKind] = (0, import_react.useState)("local");
  const [smbUrl, setSmbUrl] = (0, import_react.useState)("");
  const [mountPoint, setMountPoint] = (0, import_react.useState)("");
  const [connecting, setConnecting] = (0, import_react.useState)(false);
  const [folder, setFolder] = (0, import_react.useState)("");
  const [dirs, setDirs] = (0, import_react.useState)([]);
  const [name, setName] = (0, import_react.useState)("");
  const [budget, setBudget] = (0, import_react.useState)("30");
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [choosing, setChoosing] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  const browse = async (path) => {
    try {
      setDirs(await api(`/photo-picker/api/fs/list?path=${encodeURIComponent(path)}`));
      setFolder(path);
      setError(null);
    } catch (cause) {
      setError(String(cause));
    }
  };
  const choose = async () => {
    if (choosing) return;
    setChoosing(true);
    try {
      const result = await api("/photo-picker/api/fs/choose", { method: "POST" });
      setFolder(result.path);
      setError(null);
    } catch (cause) {
      setError(String(cause));
    } finally {
      setChoosing(false);
    }
  };
  const connectSmb = async () => {
    if (connecting) return;
    setConnecting(true);
    setError(null);
    try {
      const connected = await api("/photo-picker/api/fs/smb/connect", {
        method: "POST",
        body: JSON.stringify({ url: smbUrl })
      });
      setMountPoint(connected.mountPoint);
      setFolder(connected.sourcePath ?? connected.mountPoint);
    } catch (cause) {
      setError(String(cause));
    } finally {
      setConnecting(false);
    }
  };
  const create = async () => {
    setBusy(true);
    setError(null);
    try {
      const source = sourceKind === "smb" ? { kind: "smb", path: folder || mountPoint, mountPoint, url: smbUrl } : { kind: "local", path: folder };
      const project = await api("/photo-picker/api/projects", {
        method: "POST",
        body: JSON.stringify({
          source,
          name: name === "" ? void 0 : name,
          budgetCny: Number(budget) || 30
        })
      });
      onCreated(project.id);
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-card pp-panel", style: { maxWidth: 700 }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-form", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-page-nav", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BackButton, { label: t("back"), onClick: onCancel }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { as: "div", label: t("sourceType"), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      Tabs,
      {
        label: t("sourceType"),
        value: sourceKind,
        items: [
          { value: "local", label: t("sourceLocal") },
          {
            value: "smb",
            label: `${t("sourceSmb")}${SMB_ENABLED ? "" : ` \xB7 ${t("smbUnavailable")}`}`,
            disabled: !SMB_ENABLED,
            title: SMB_ENABLED ? void 0 : t("smbUnavailable")
          }
        ],
        onChange: (value) => {
          if (value === "local") setMountPoint("");
          setSourceKind(value);
          setError(null);
        }
      }
    ) }),
    sourceKind === "local" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { as: "div", label: t("folder"), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { alignItems: "stretch" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          Input,
          {
            value: folder,
            onChange: (event) => setFolder(event.target.value),
            placeholder: "/Users/\u2026/Pictures",
            "aria-label": t("folder"),
            style: { flex: 1 }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: choosing, onClick: choose, children: choosing ? t("choosingFolder") : t("choose") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => browse(folder), children: t("browse") })
      ] }) }),
      dirs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-card pp-dir-list", children: dirs.map((dir) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "pp-dir-row", onClick: () => browse(dir.path), children: dir.name }, dir.path)) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Field, { as: "div", label: t("smbUrl"), help: t("smbHint"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { alignItems: "stretch" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          Input,
          {
            value: smbUrl,
            onChange: (event) => {
              setSmbUrl(event.target.value);
              setMountPoint("");
              setError(null);
            },
            placeholder: "smb://192.168.12.199/yueao",
            "aria-label": t("smbUrl"),
            style: { flex: 1 }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: connecting || smbUrl === "", onClick: connectSmb, children: connecting ? t("smbConnecting") : t("smbConnect") })
      ] }),
      mountPoint !== "" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-field-help", children: [
        t("smbConnected"),
        ": ",
        mountPoint
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { label: t("name"), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Input, { value: name, onChange: (event) => setName(event.target.value), placeholder: t("namePlaceholder") }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { label: t("budget"), className: "pp-field-narrow", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Input, { value: budget, onChange: (event) => setBudget(event.target.value) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ActionBar, { end: true, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", disabled: busy || (sourceKind === "local" ? folder === "" : mountPoint === ""), onClick: create, children: busy ? t("creating") : t("create") }) }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error })
  ] }) });
}
var VERDICT_COLORS = {
  keep: "var(--pp-status-keep)",
  maybe: "var(--pp-status-maybe)",
  reject: "var(--pp-status-reject)"
};
var DIMENSION_LABELS = {
  composition: "dimensionComposition",
  light: "dimensionLight",
  color: "dimensionColor",
  technique: "dimensionTechnique",
  post_potential: "dimensionPostPotential",
  moment: "dimensionMoment"
};
function ReviewSection({ t, projectId, version, onChanged, onFocusChange }) {
  const PAGE_SIZE = 200;
  const [items, setItems] = (0, import_react.useState)([]);
  const [total, setTotal] = (0, import_react.useState)(0);
  const [nextOffset, setNextOffset] = (0, import_react.useState)(0);
  const [hasMore, setHasMore] = (0, import_react.useState)(false);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [loadingMore, setLoadingMore] = (0, import_react.useState)(false);
  const [filter, setFilter] = (0, import_react.useState)("all");
  const [scene, setScene] = (0, import_react.useState)("all");
  const [sort, setSort] = (0, import_react.useState)("score");
  const [selected, setSelected] = (0, import_react.useState)([]);
  const [undo, setUndo] = (0, import_react.useState)([]);
  const [single, setSingle] = (0, import_react.useState)(null);
  const [groupView, setGroupView] = (0, import_react.useState)(null);
  const [error, setError] = (0, import_react.useState)(null);
  const [extractingStyle, setExtractingStyle] = (0, import_react.useState)(false);
  const [styleNotice, setStyleNotice] = (0, import_react.useState)(null);
  const itemsRef = (0, import_react.useRef)([]);
  const requestRef = (0, import_react.useRef)(0);
  const wallRef = (0, import_react.useRef)(null);
  const sentinelRef = (0, import_react.useRef)(null);
  const [wallWidth, setWallWidth] = (0, import_react.useState)(0);
  const [visibleRange, setVisibleRange] = (0, import_react.useState)({ start: 0, end: 20 });
  const filterKey = `${filter}|${scene}|${sort}`;
  const lastFilterKey = (0, import_react.useRef)("");
  const photoListScrollRef = (0, import_react.useRef)(0);
  const restorePhotoListScrollRef = (0, import_react.useRef)(false);
  const loadingMoreRef = (0, import_react.useRef)(false);
  const rememberPhotoListScroll = () => {
    const root = wallRef.current?.closest(".pp-page");
    if (root !== null) photoListScrollRef.current = root.scrollTop;
  };
  const openPhoto = (id) => {
    rememberPhotoListScroll();
    setSingle(id);
  };
  const closePhoto = () => {
    restorePhotoListScrollRef.current = true;
    setSingle(null);
  };
  (0, import_react.useEffect)(() => {
    onFocusChange?.(single !== null || groupView !== null);
  }, [single, groupView, onFocusChange]);
  (0, import_react.useLayoutEffect)(() => {
    if (!restorePhotoListScrollRef.current || single !== null || groupView !== null) return;
    const root = wallRef.current?.closest(".pp-page");
    if (root === null) return;
    let frame = 0;
    let attempts = 0;
    const apply2 = () => {
      root.scrollTop = photoListScrollRef.current;
      attempts += 1;
      if (attempts < 3) frame = requestAnimationFrame(apply2);
      else restorePhotoListScrollRef.current = false;
    };
    apply2();
    frame = requestAnimationFrame(apply2);
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, [single, groupView, items.length]);
  const fetchPage = async (offset) => {
    const params = new URLSearchParams({ scope: "review", sort, limit: String(PAGE_SIZE), offset: String(offset) });
    if (filter !== "all") params.set("verdict", filter);
    if (filter === "reject") params.set("includeAiRejected", "1");
    if (scene !== "all") params.set("scene", scene);
    return api(`/photo-picker/api/projects/${projectId}/photos?${params.toString()}`);
  };
  const applyItems = (next, count) => {
    itemsRef.current = next;
    setItems(next);
    setTotal(count);
    setNextOffset(next.length);
    setHasMore(next.length < count);
  };
  const loadPage = async (offset, append) => {
    const generation = ++requestRef.current;
    if (append) setLoadingMore(true);
    else {
      setLoading(true);
      setSelected([]);
    }
    try {
      const data = await fetchPage(offset);
      if (generation !== requestRef.current) return;
      const seen = /* @__PURE__ */ new Set();
      const merged = [];
      for (const item of [...append ? itemsRef.current : [], ...data.items ?? []]) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          merged.push(item);
        }
      }
      applyItems(merged, Number(data.total ?? merged.length));
      setError(null);
    } catch (cause) {
      if (generation === requestRef.current) setError(String(cause));
    } finally {
      if (generation === requestRef.current) {
        setLoading(false);
        setLoadingMore(false);
      }
    }
  };
  const refreshLoaded = async () => {
    const count = itemsRef.current.length;
    if (count === 0) {
      await loadPage(0, false);
      return;
    }
    const generation = ++requestRef.current;
    setLoadingMore(true);
    try {
      const pages = Math.ceil(count / PAGE_SIZE);
      const results = [];
      for (let page = 0; page < pages; page += 1) {
        const data = await fetchPage(page * PAGE_SIZE);
        if (generation !== requestRef.current) return;
        results.push(data);
      }
      const seen = /* @__PURE__ */ new Set();
      const merged = [];
      for (const data of results) {
        for (const item of data.items ?? []) {
          if (!seen.has(item.id)) {
            seen.add(item.id);
            merged.push(item);
          }
        }
      }
      applyItems(merged, Number(results[0]?.total ?? merged.length));
      setError(null);
    } catch (cause) {
      if (generation === requestRef.current) setError(String(cause));
    } finally {
      if (generation === requestRef.current) setLoadingMore(false);
    }
  };
  const loadMore = async () => {
    if (!hasMore || loading || loadingMoreRef.current) return itemsRef.current;
    loadingMoreRef.current = true;
    try {
      await loadPage(nextOffset, true);
    } finally {
      loadingMoreRef.current = false;
    }
    return itemsRef.current;
  };
  (0, import_react.useEffect)(() => {
    const isFirst = lastFilterKey.current === "";
    const reset = isFirst || lastFilterKey.current !== filterKey;
    lastFilterKey.current = filterKey;
    if (reset) {
      void loadPage(0, false);
      wallRef.current?.scrollIntoView({ block: "start" });
    } else {
      void refreshLoaded();
    }
  }, [filter, scene, sort, version]);
  (0, import_react.useEffect)(() => {
    if (!hasMore || loading || loadingMore || items.length === 0 || sentinelRef.current === null) return;
    const scrollRoot = wallRef.current?.closest(".pp-page");
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) void loadMore();
    }, { root: scrollRoot ?? null, rootMargin: "400px" });
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore, loading, loadingMore, items.length, nextOffset, filter, scene, sort, wallWidth]);
  (0, import_react.useEffect)(() => {
    if (!hasMore || loading || loadingMore || items.length === 0) return;
    const root = wallRef.current?.closest(".pp-page");
    const target = root ?? window;
    const check = () => {
      const sentinel = sentinelRef.current;
      if (sentinel === null) return;
      const bottom = root === null ? window.innerHeight : root.getBoundingClientRect().bottom;
      if (sentinel.getBoundingClientRect().top <= bottom + 500) void loadMore();
    };
    target.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
    return () => {
      target.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [hasMore, loading, loadingMore, nextOffset, items.length, filter, scene, sort, wallWidth]);
  (0, import_react.useEffect)(() => {
    const el = wallRef.current;
    if (el === null) return;
    const update = () => setWallWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [items.length, single, groupView]);
  const narrow = typeof window !== "undefined" && window.matchMedia("(max-width: 880px)").matches;
  const columns = computeColumns(wallWidth, narrow ? TILE_MIN_NARROW : TILE_MIN, TILE_GAP);
  const rowHeight = computeRowHeight(wallWidth, columns, TILE_GAP);
  const totalRows = Math.ceil(items.length / columns);
  (0, import_react.useEffect)(() => {
    const wall = wallRef.current;
    if (wall === null) return;
    const root = wall.closest(".pp-page");
    if (root === null) return;
    let frame = 0;
    const update = () => {
      const wallTop = wall.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
      const next = computeVisibleRows({
        scrollTop: root.scrollTop,
        wallTop,
        rowHeight,
        totalRows,
        viewportHeight: root.clientHeight,
        overscan: 2
      });
      setVisibleRange((current) => current.start === next.start && current.end === next.end ? current : next);
    };
    const onScroll = () => {
      if (frame !== 0) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame);
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [wallWidth, rowHeight, totalRows, items.length, single, groupView]);
  const markDecided = (photoIds, verdict) => {
    const ids = new Set(photoIds);
    setItems((current) => current.map((item) => {
      if (!ids.has(item.id)) return item;
      if (verdict === "auto") return { ...item, humanVerdict: null, verdict: item.aiVerdict ?? "maybe" };
      return { ...item, humanVerdict: verdict, verdict };
    }));
  };
  const decide = async (photoIds, verdict) => {
    if (photoIds.length === 0) return;
    const previous = {};
    for (const item of itemsRef.current) if (photoIds.includes(item.id)) previous[item.id] = item.humanVerdict;
    try {
      await api(`/photo-picker/api/projects/${projectId}/decisions`, {
        method: "POST",
        body: JSON.stringify({ photoIds, verdict })
      });
      setUndo((stack) => [{ previous }, ...stack].slice(0, 20));
      setSelected([]);
      markDecided(photoIds, verdict);
      onChanged?.();
    } catch (cause) {
      setError(String(cause));
    }
  };
  const undoLast = async () => {
    const entry = undo[0];
    if (entry === void 0) return;
    const groups = {};
    const previous = entry.previous;
    for (const [photoId, verdict] of Object.entries(previous)) {
      const key = verdict ?? "auto";
      groups[key] = [...groups[key] ?? [], photoId];
    }
    try {
      for (const [verdict, photoIds] of Object.entries(groups)) {
        await api(`/photo-picker/api/projects/${projectId}/decisions`, {
          method: "POST",
          body: JSON.stringify({ photoIds, verdict })
        });
        markDecided(photoIds, verdict);
      }
      setUndo((stack) => stack.slice(1));
      onChanged?.();
    } catch (cause) {
      setError(String(cause));
    }
  };
  const toggle = (photoId) => setSelected((current) => current.includes(photoId) ? current.filter((id) => id !== photoId) : [...current, photoId]);
  if (groupView !== null) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      GroupCompare,
      {
        t,
        projectId,
        groupId: groupView,
        version,
        onNavigate: setGroupView,
        onClose: () => setGroupView(null),
        onDecided: async () => {
          await refreshLoaded();
          onChanged?.();
        }
      }
    );
  }
  if (single !== null) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      PhotoSingle,
      {
        t,
        projectId,
        items,
        photoId: single,
        version,
        onNavigate: setSingle,
        onNeedMore: loadMore,
        onOpenGroup: setGroupView,
        onDecide: decide,
        onScenesUpdated: async () => {
          await refreshLoaded();
          onChanged?.();
        },
        onClose: closePhoto
      }
    );
  }
  const filters = [
    ["all", t("filterAll")],
    ["keep", verdictLabel(t, "keep")],
    ["maybe", verdictLabel(t, "maybe")],
    ["reject", verdictLabel(t, "reject")]
  ];
  const selectedPhotos = items.filter((item) => selected.includes(item.id));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "pp-review", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toolbar-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-section-title", children: t("review") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          Segmented,
          {
            label: t("review"),
            value: filter,
            items: filters.map(([value, label]) => ({ value, label })),
            onChange: setFilter
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toolbar-group pp-toolbar-end", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-toolbar-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("sceneFilter") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { value: scene, onChange: (event) => setScene(event.target.value), className: "pp-select pp-select-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "all", children: t("filterAll") }),
            Object.keys(SCENE_KEYS).map((key) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: key, children: t(SCENE_KEYS[key]) }, key))
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-toolbar-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("sortLabel") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { value: sort, onChange: (event) => setSort(event.target.value), className: "pp-select pp-select-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "score", children: t("sortScore") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "score_asc", children: t("sortScoreAsc") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "group", children: t("sortGroup") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "taken_at", children: t("sortTaken") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "rel_path", children: t("sortPath") })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-muted", children: [
          total,
          " ",
          t("photos")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: undo.length === 0, onClick: undoLast, children: t("undoAction") })
      ] })
    ] }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-error", children: [
      error,
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", onClick: () => loadPage(0, false), children: t("retry") })
    ] }),
    loading && items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "loading", title: t("loading") }) : items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      StateCard,
      {
        kind: "empty",
        title: t("reviewEmpty"),
        action: filter !== "all" || scene !== "all" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => {
          setFilter("all");
          setScene("all");
        }, children: t("clearFilters") }) : void 0
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-wall", ref: wallRef, style: { height: totalRows * rowHeight }, children: Array.from({ length: Math.max(0, visibleRange.end - visibleRange.start) }, (_, offset) => {
        const row = visibleRange.start + offset;
        const rowItems = items.slice(row * columns, (row + 1) * columns);
        if (rowItems.length === 0) return null;
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "div",
          {
            className: "pp-wall-row",
            style: {
              top: row * rowHeight,
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`
            },
            children: rowItems.map((item) => {
              const sceneText = Array.isArray(item.scenes) ? item.scenes.map((value) => sceneLabel(t, value)).join(" \xB7 ") : "";
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-tile-wrap", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: `pp-tile${selected.includes(item.id) ? " selected" : ""}`,
                    title: sceneText === "" ? item.relPath : `${item.relPath} \xB7 ${sceneText}`,
                    "aria-label": sceneText === "" ? item.relPath : `${item.relPath} \xB7 ${sceneText}`,
                    onClick: () => openPhoto(item.id),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: `${item.thumbUrl}?v=${version}`, alt: item.relPath, loading: "lazy" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "span",
                        {
                          className: "pp-tile-bar",
                          style: { background: VERDICT_COLORS[item.verdict] ?? "var(--dsw-alias-border-l2)" }
                        }
                      ),
                      item.score !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-tile-score", children: Number(item.score).toFixed(1) }),
                      sceneText !== "" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-tile-scenes", children: sceneText }),
                      item.humanVerdict !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-tile-human", children: verdictLabel(t, item.humanVerdict) })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    className: "pp-check",
                    type: "checkbox",
                    checked: selected.includes(item.id),
                    onChange: () => toggle(item.id),
                    "aria-label": item.relPath
                  }
                )
              ] }, item.id);
            })
          },
          `row-${row}`
        );
      }) }),
      hasMore && wallWidth > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-load-more", ref: sentinelRef, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "ghost", disabled: loadingMore, onClick: () => {
        void loadMore();
      }, children: loadingMore ? t("loading") : t("loadMore") }) })
    ] }),
    selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-batch", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-muted", children: [
        t("selectedCount"),
        " ",
        selected.length
      ] }),
      selected.length >= 1 && selected.length <= 5 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => setExtractingStyle(true), children: t("styleExtractAction") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => decide(selected, "keep"), children: t("keep") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => decide(selected, "maybe"), children: t("maybe") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "danger", onClick: () => decide(selected, "reject"), children: t("reject") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "ghost", onClick: () => setSelected([]), children: t("clearSelection") })
    ] }),
    extractingStyle && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      StyleExtractDialog,
      {
        t,
        items: selectedPhotos.map((item) => ({ ...item, projectId })),
        onClose: () => setExtractingStyle(false),
        onDone: (result) => {
          setExtractingStyle(false);
          const warning = result?.warning !== null && result?.warning !== void 0 ? ` \xB7 ${result.warning}` : "";
          setStyleNotice(`${t("styleExtracted").replace("{name}", String(result?.preset?.name ?? ""))}${warning}`);
        }
      }
    ),
    styleNotice !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toast", "data-kind": "done", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 }, children: styleNotice }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "ghost", onClick: () => setStyleNotice(null), children: t("close") })
    ] })
  ] });
}
function storedGuide(key) {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}
function storeGuide(key, value) {
  try {
    localStorage.setItem(key, value ? "1" : "0");
  } catch {
  }
}
function SceneEditor({ t, projectId, photoId, detail, onClose, onSaved }) {
  const [selected, setSelected] = (0, import_react.useState)(Array.isArray(detail.scenes) ? detail.scenes : []);
  const [primary, setPrimary] = (0, import_react.useState)(detail.primaryScene ?? null);
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  const toggle = (scene) => {
    setSelected((current) => {
      if (current.includes(scene)) {
        const next = current.filter((value) => value !== scene);
        if (primary === scene) setPrimary(next[0] ?? null);
        return next;
      }
      if (current.length >= 3) return current;
      return [...current, scene];
    });
  };
  const save = async (clear = false) => {
    setBusy(true);
    setError(null);
    try {
      const nextScenes = clear ? [] : selected;
      await api(`/photo-picker/api/projects/${projectId}/photos/${photoId}/scenes`, {
        method: "PATCH",
        body: JSON.stringify({
          scenes: nextScenes,
          primaryScene: clear || nextScenes.length === 0 ? null : nextScenes.includes(primary ?? "") ? primary : nextScenes[0]
        })
      });
      await onSaved();
      onClose();
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ModalShell, { title: t("editScenes"), closeLabel: t("close"), onClose, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-form", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: t("sceneEditHint") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-option-group pp-option-group-wrap pp-option-group-scene", role: "group", "aria-label": t("editScenes"), children: Object.entries(SCENE_KEYS).map(([scene, key]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "input",
        {
          type: "checkbox",
          checked: selected.includes(scene),
          disabled: busy || !selected.includes(scene) && selected.length >= 3,
          onChange: () => toggle(scene)
        }
      ),
      t(key)
    ] }, scene)) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { label: t("primaryScene"), children: selected.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: t("primarySceneEmpty") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-option-group pp-option-group-primary", role: "radiogroup", "aria-label": t("primaryScene"), children: selected.map((scene) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "input",
        {
          type: "radio",
          name: "primary-scene",
          value: scene,
          disabled: busy,
          checked: (primary ?? selected[0]) === scene,
          onChange: () => setPrimary(scene)
        }
      ),
      sceneLabel(t, scene)
    ] }, scene)) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: detail.sceneSource === "human" ? t("sceneSourceHuman") : t("sceneSourceAi") }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(ActionBar, { end: true, children: [
      detail.sceneSource === "human" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "ghost", disabled: busy, onClick: () => save(true), children: t("resetScenes") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: busy, onClick: onClose, children: t("cancel") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", disabled: busy, onClick: () => save(false), children: t("saveScenes") })
    ] })
  ] }) });
}
var RECIPE_CONTROLS = [
  { key: "exposureEv", label: "editExposure", min: -2, max: 2, step: 0.05, digits: 2, signed: true, unit: "EV" },
  { key: "contrast", label: "editContrast", min: -1, max: 1, step: 0.01, digits: 2, signed: true, unit: "" },
  { key: "saturation", label: "editSaturation", min: -1, max: 1, step: 0.01, digits: 2, signed: true, unit: "" },
  { key: "sharpen", label: "editSharpen", min: 0, max: 2, step: 0.01, digits: 2, signed: false, unit: "" },
  { key: "rotate", label: "editRotate", min: -5, max: 5, step: 0.1, digits: 1, signed: true, unit: "\xB0" }
];
function defaultRecipe() {
  return {
    version: 1,
    crop: { left: 0, top: 0, width: 1, height: 1 },
    rotate: 0,
    exposureEv: 0,
    contrast: 0,
    saturation: 0,
    sharpen: 0,
    curves: normalizeCurves({})
  };
}
function isIdentityDraft(recipe) {
  const crop = recipe?.crop ?? { left: 0, top: 0, width: 1, height: 1 };
  return Math.abs(crop.left) < 1e-6 && Math.abs(crop.top) < 1e-6 && Math.abs(crop.width - 1) < 1e-6 && Math.abs(crop.height - 1) < 1e-6 && Math.abs(recipe?.rotate ?? 0) < 1e-6 && Math.abs(recipe?.exposureEv ?? 0) < 1e-6 && Math.abs(recipe?.contrast ?? 0) < 1e-6 && Math.abs(recipe?.saturation ?? 0) < 1e-6 && Math.abs(recipe?.sharpen ?? 0) < 1e-6 && isIdentityCurves(recipe?.curves);
}
var CROP_HANDLES = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];
var CROP_HANDLE_KEYS = {
  nw: "cropHandleNw",
  n: "cropHandleN",
  ne: "cropHandleNe",
  e: "cropHandleE",
  se: "cropHandleSe",
  s: "cropHandleS",
  sw: "cropHandleSw",
  w: "cropHandleW"
};
function cropRatioLabel(id, frameAspect, swapped) {
  if (id === "free") return "";
  const [long, short] = id.split(/:/);
  const horizontal = frameAspect >= 1 ? !swapped : swapped;
  return horizontal ? `${long}:${short}` : `${short}:${long}`;
}
function CropRatioIcon({ id }) {
  if (id === "free") {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-crop-ratio-icon pp-crop-ratio-icon-free", "aria-hidden": "true" });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-crop-ratio-icon", "data-ratio": id, "aria-hidden": "true" });
}
function CropOverlay({ t, crop, frameAspect, aspect, onChange }) {
  const layerRef = (0, import_react.useRef)(null);
  const dragRef = (0, import_react.useRef)(null);
  const [dragging, setDragging] = (0, import_react.useState)(false);
  const current = normalizeCrop(crop);
  const start = (handle, event) => {
    event.preventDefault();
    event.stopPropagation();
    const layer = layerRef.current;
    if (layer === null) return;
    const rect = layer.getBoundingClientRect();
    layer.setPointerCapture?.(event.pointerId);
    setDragging(true);
    dragRef.current = {
      handle,
      startX: event.clientX,
      startY: event.clientY,
      crop: current,
      width: rect.width,
      height: rect.height
    };
  };
  const move = (event) => {
    const drag = dragRef.current;
    if (drag === null) return;
    const dx = (event.clientX - drag.startX) / Math.max(1, drag.width);
    const dy = (event.clientY - drag.startY) / Math.max(1, drag.height);
    onChange(resizeCrop(drag.crop, drag.handle, dx, dy, frameAspect, aspect));
  };
  const end = (event) => {
    if (dragRef.current === null) return;
    dragRef.current = null;
    setDragging(false);
    layerRef.current?.releasePointerCapture?.(event.pointerId);
  };
  const nudge = (event, handle) => {
    const dx = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    const dy = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
    if (dx === 0 && dy === 0) return;
    event.preventDefault();
    event.stopPropagation();
    const step = event.shiftKey ? 0.01 : 5e-3;
    if (handle === "move" && !event.shiftKey) {
      onChange(moveCrop(current, dx * step, dy * step));
    } else {
      onChange(resizeCrop(current, handle === "move" ? "se" : handle, dx * step, dy * step, frameAspect, aspect));
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      className: "pp-crop-layer",
      ref: layerRef,
      onPointerMove: move,
      onPointerUp: end,
      onPointerCancel: end,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-crop-mask", style: { left: 0, right: 0, top: 0, height: `${current.top * 100}%` } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-crop-mask", style: { left: 0, right: 0, top: `${(current.top + current.height) * 100}%`, bottom: 0 } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-crop-mask", style: { left: 0, width: `${current.left * 100}%`, top: `${current.top * 100}%`, height: `${current.height * 100}%` } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-crop-mask", style: { left: `${(current.left + current.width) * 100}%`, right: 0, top: `${current.top * 100}%`, height: `${current.height * 100}%` } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "div",
          {
            className: "pp-crop-selection",
            role: "group",
            tabIndex: 0,
            "aria-label": t("cropArea"),
            style: { left: `${current.left * 100}%`, top: `${current.top * 100}%`, width: `${current.width * 100}%`, height: `${current.height * 100}%` },
            onPointerDown: (event) => start("move", event),
            onKeyDown: (event) => nudge(event, "move"),
            children: [
              dragging && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-crop-thirds", "aria-hidden": "true", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "v", style: { left: "33.333%" } }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "v", style: { left: "66.666%" } }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "h", style: { top: "33.333%" } }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "h", style: { top: "66.666%" } })
              ] }),
              CROP_HANDLES.map((handle) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "span",
                {
                  className: `pp-crop-handle pp-crop-handle-${handle}`,
                  role: "button",
                  tabIndex: 0,
                  "aria-label": t(CROP_HANDLE_KEYS[handle]),
                  onPointerDown: (event) => start(handle, event),
                  onKeyDown: (event) => nudge(event, handle)
                },
                handle
              ))
            ]
          }
        )
      ]
    }
  );
}
function PresetCard({ name, title, thumb, badge, onClick }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "pp-preset-card", title, onClick, children: [
    thumb === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-preset-thumb pp-preset-thumb-empty", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { className: "pp-preset-thumb", src: thumb, alt: "" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-preset-name", children: name }),
    badge !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-preset-badge", children: badge })
  ] });
}
var CURVE_TABS = [
  { value: "master", labelKey: "curveMaster", dot: "rgb" },
  { value: "r", labelKey: "curveRed", dot: "red" },
  { value: "g", labelKey: "curveGreen", dot: "green" },
  { value: "b", labelKey: "curveBlue", dot: "blue" },
  { value: "luma", labelKey: "curveLuma", dot: "luma" }
];
var CURVE_ACCENTS = {
  master: "var(--dsw-alias-brand-primary)",
  r: "var(--pp-status-reject)",
  g: "var(--pp-status-keep)",
  b: "var(--dsw-alias-brand-primary)",
  luma: "var(--dsw-alias-label-secondary)"
};
function CurveEditor({ t, curves, onChange }) {
  const [channel, setChannel] = (0, import_react.useState)("master");
  const [dragging, setDragging] = (0, import_react.useState)(null);
  const normalized = normalizeCurves(curves);
  const points = normalized[channel] ?? [];
  const setPoints = (next) => {
    onChange({ ...normalized, [channel]: normalizeCurve(next) });
  };
  const pointFrom = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height))
    };
  };
  const startOnGraph = (event) => {
    if (event.button !== 0) return;
    const point = pointFrom(event);
    const next = normalizeCurve([...points, [point.x, point.y]]);
    const index = next.findIndex(([x, y]) => Math.abs(x - point.x) < 1e-4 && Math.abs(y - point.y) < 1e-4);
    onChange({ ...normalized, [channel]: next });
    if (index >= 0) {
      setDragging(index);
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
  };
  const startPoint = (index, event) => {
    event.stopPropagation();
    if (index === 0 || index === points.length - 1) return;
    event.preventDefault();
    const svg = event.currentTarget.ownerSVGElement;
    svg?.setPointerCapture?.(event.pointerId);
    setDragging(index);
  };
  const movePoint = (event) => {
    if (dragging === null) return;
    const point = pointFrom(event);
    const lower = points[dragging - 1][0] + 2e-3;
    const upper = points[dragging + 1][0] - 2e-3;
    setPoints(points.map((current, index) => index === dragging ? [Math.min(upper, Math.max(lower, point.x)), point.y] : current));
  };
  const endPoint = (event) => {
    if (dragging === null) return;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    setDragging(null);
  };
  const removePoint = (index) => {
    if (index === 0 || index === points.length - 1) return;
    setPoints(points.filter((_, at) => at !== index));
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-curve-editor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-curve-head", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-curve-channels", role: "tablist", "aria-label": t("curveChannels"), children: CURVE_TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": channel === tab.value,
        className: "pp-curve-channel",
        onClick: () => setChannel(tab.value),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `pp-channel-dot pp-channel-dot-${tab.dot}`, "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t(tab.labelKey) })
        ]
      },
      tab.value
    )) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-curve-reset-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        Button,
        {
          size: "sm",
          variant: "ghost",
          disabled: isIdentityCurve(points),
          onClick: () => setPoints([[0, 0], [1, 1]]),
          children: t("curveResetChannel")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        Button,
        {
          size: "sm",
          variant: "ghost",
          disabled: isIdentityCurves(normalized),
          onClick: () => onChange(normalizeCurves({})),
          children: t("curveResetAll")
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "svg",
      {
        className: "pp-curve-graph",
        viewBox: "0 0 100 100",
        preserveAspectRatio: "xMidYMid meet",
        role: "img",
        "aria-label": t("curveGraphLabel"),
        style: { "--pp-curve-accent": CURVE_ACCENTS[channel] },
        onPointerDown: startOnGraph,
        onPointerMove: movePoint,
        onPointerUp: endPoint,
        onPointerCancel: endPoint,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "0", y: "0", width: "100", height: "100", className: "pp-curve-bg" }),
          dragging !== null && [25, 50, 75].map((value) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react.default.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: value, y1: "0", x2: value, y2: "100", className: "pp-curve-grid" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: "0", y1: value, x2: "100", y2: value, className: "pp-curve-grid" })
          ] }, value)),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: "0", y1: "100", x2: "100", y2: "0", className: "pp-curve-diagonal" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: curvePath(points), className: "pp-curve-line" }),
          points.map((point, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "circle",
            {
              cx: point[0] * 100,
              cy: (1 - point[1]) * 100,
              r: index === 0 || index === points.length - 1 ? 2.2 : 3.2,
              className: "pp-curve-point",
              onPointerDown: (event) => startPoint(index, event),
              onDoubleClick: (event) => {
                event.stopPropagation();
                removePoint(index);
              },
              onClick: (event) => event.stopPropagation()
            },
            index
          ))
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-curve-hint", children: t("curveEditHint") })
  ] });
}
function StyleExtractDialog({ t, items, onClose, onDone }) {
  const [name, setName] = (0, import_react.useState)("");
  const [useAi, setUseAi] = (0, import_react.useState)(true);
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  const submit = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const result = await api("/photo-picker/api/style-presets", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          useAi,
          items: items.map((item) => ({ projectId: item.projectId, photoId: item.id }))
        })
      });
      onDone(result);
      onClose();
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ModalShell, { title: t("styleExtractTitle"), closeLabel: t("close"), onClose, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-style-dialog", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: t("styleSampleCount").replace("{n}", String(items.length)) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Field, { label: t("styleName"), help: t("styleNameHint"), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Input, { value: name, maxLength: 80, placeholder: useAi ? t("styleNameAiPlaceholder") : "", onChange: (event) => setName(event.target.value) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-check-line", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: useAi, onChange: (event) => setUseAi(event.target.checked) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("styleUseAi") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: useAi ? t("styleAiHint") : t("styleLocalHint") }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(ActionBar, { end: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: busy, onClick: onClose, children: t("cancel") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", disabled: busy, onClick: () => {
        void submit();
      }, children: busy ? t("styleExtracting") : t("styleExtractAction") })
    ] })
  ] }) });
}
function PhotoSingle({ t, projectId, items, photoId, version, onNavigate, onNeedMore, onOpenGroup, onDecide, onClose, onScenesUpdated }) {
  const [detail, setDetail] = (0, import_react.useState)(null);
  const [error, setError] = (0, import_react.useState)(null);
  const [showEdited, setShowEdited] = (0, import_react.useState)(false);
  const [editedFailed, setEditedFailed] = (0, import_react.useState)(false);
  const [showGrid, setShowGrid] = (0, import_react.useState)(() => storedGuide("photoPicker.gridGuide"));
  const [showCross, setShowCross] = (0, import_react.useState)(() => storedGuide("photoPicker.crossGuide"));
  const [deciding, setDeciding] = (0, import_react.useState)(false);
  const [scoring, setScoring] = (0, import_react.useState)(false);
  const [scoreError, setScoreError] = (0, import_react.useState)(null);
  const [scoreNotice, setScoreNotice] = (0, import_react.useState)(null);
  const [sceneEditorOpen, setSceneEditorOpen] = (0, import_react.useState)(false);
  const [draftRecipe, setDraftRecipe] = (0, import_react.useState)(() => defaultRecipe());
  const [draftPreviewUrl, setDraftPreviewUrl] = (0, import_react.useState)(null);
  const [cropEditing, setCropEditing] = (0, import_react.useState)(false);
  const [cropFrameUrl, setCropFrameUrl] = (0, import_react.useState)(null);
  const [cropFrame, setCropFrame] = (0, import_react.useState)(null);
  const [cropEntry, setCropEntry] = (0, import_react.useState)(null);
  const [cropRatio, setCropRatio] = (0, import_react.useState)("free");
  const [cropSwapped, setCropSwapped] = (0, import_react.useState)(false);
  const [recipeBusy, setRecipeBusy] = (0, import_react.useState)(false);
  const [recipeError, setRecipeError] = (0, import_react.useState)(null);
  const [stylePresets, setStylePresets] = (0, import_react.useState)([]);
  const [styleError, setStyleError] = (0, import_react.useState)(null);
  const [editGroup, setEditGroup] = (0, import_react.useState)("info");
  const [presetThumbs, setPresetThumbs] = (0, import_react.useState)({});
  const presetThumbsRef = (0, import_react.useRef)({});
  const draftPreviewUrlRef = (0, import_react.useRef)(null);
  const cropFrameUrlRef = (0, import_react.useRef)(null);
  const cropPanelRef = (0, import_react.useRef)(null);
  const draftIsIdentity = isIdentityDraft(draftRecipe);
  const draftCrop = normalizeCrop(draftRecipe?.crop);
  const savedCrop = normalizeCrop(detail?.editRecipe?.crop);
  const cropDirty = JSON.stringify(draftCrop) !== JSON.stringify(savedCrop);
  const curvesDirty = JSON.stringify(normalizeCurves(draftRecipe?.curves)) !== JSON.stringify(normalizeCurves(detail?.editRecipe?.curves));
  const draftDirty = detail === null ? false : cropDirty || curvesDirty || RECIPE_CONTROLS.some((control) => Number(draftRecipe?.[control.key] ?? 0) !== Number(detail?.editRecipe?.[control.key] ?? 0));
  const detailAspect = frameAspectOf(detail?.width, detail?.height, detail?.orientation);
  const frameAspect = cropFrame !== null ? cropFrame.width / cropFrame.height : detailAspect;
  const selectedRatio = CROP_RATIOS.find((item) => item.id === cropRatio);
  const cropAspect = selectedRatio?.value ? orientedAspect(selectedRatio.value, frameAspect, cropSwapped) : null;
  const cropBaseIdentity = isIdentityDraft({ ...draftRecipe, crop: { left: 0, top: 0, width: 1, height: 1 } });
  const curveKey = JSON.stringify(normalizeCurves(draftRecipe?.curves));
  const cropBaseKey = RECIPE_CONTROLS.map((control) => Number(draftRecipe?.[control.key] ?? 0)).join("|") + `|${curveKey}`;
  const presetBaseKey = JSON.stringify({
    crop: draftCrop,
    rotate: draftRecipe?.rotate,
    exposureEv: draftRecipe?.exposureEv,
    contrast: draftRecipe?.contrast,
    saturation: draftRecipe?.saturation,
    sharpen: draftRecipe?.sharpen
  });
  const needMoreRef = (0, import_react.useRef)(onNeedMore);
  (0, import_react.useEffect)(() => {
    needMoreRef.current = onNeedMore;
  }, [onNeedMore]);
  const loadDetail = async () => {
    const next = await api(`/photo-picker/api/projects/${projectId}/photos/${photoId}`);
    setDetail(next);
    setError(null);
  };
  const loadStylePresets = async () => {
    try {
      const data = await api("/photo-picker/api/style-presets");
      setStylePresets(Array.isArray(data) ? data : []);
      setStyleError(null);
    } catch (cause) {
      setStyleError(String(cause));
    }
  };
  const applyCurves = (curves, saturation) => {
    setShowEdited(true);
    setDraftRecipe((current) => ({
      ...current,
      curves: normalizeCurves(curves),
      ...saturation === void 0 ? {} : { saturation }
    }));
  };
  const removeStylePreset = async (id) => {
    try {
      await api(`/photo-picker/api/style-presets/${encodeURIComponent(id)}`, { method: "DELETE" });
      await loadStylePresets();
    } catch (cause) {
      setStyleError(String(cause));
    }
  };
  (0, import_react.useEffect)(() => {
    void loadStylePresets();
  }, []);
  (0, import_react.useEffect)(() => {
    if (!detail) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      const entries = [
        ...BUILTIN_CURVE_PRESETS.map((preset) => ({ key: preset.id, curves: preset.curves })),
        ...stylePresets.map((preset) => ({
          key: `style:${preset.id}`,
          curves: preset.curves,
          saturation: preset.saturation
        }))
      ];
      const next = {};
      await Promise.all(entries.map(async (entry) => {
        try {
          const recipe2 = {
            ...draftRecipe,
            curves: normalizeCurves(entry.curves),
            ...entry.saturation === void 0 ? {} : { saturation: entry.saturation }
          };
          const response = await fetch(`/photo-picker/api/projects/${projectId}/photos/${photoId}/edit-thumb`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ recipe: recipe2 }),
            signal: controller.signal
          });
          if (!response.ok) return;
          const blob = await response.blob();
          if (!controller.signal.aborted) next[entry.key] = URL.createObjectURL(blob);
        } catch {
        }
      }));
      if (controller.signal.aborted) {
        Object.values(next).forEach((url) => URL.revokeObjectURL(url));
        return;
      }
      Object.values(presetThumbsRef.current).forEach((url) => URL.revokeObjectURL(url));
      presetThumbsRef.current = next;
      setPresetThumbs(next);
    }, 280);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [detail?.editSignature, photoId, presetBaseKey, stylePresets]);
  (0, import_react.useEffect)(() => () => {
    Object.values(presetThumbsRef.current).forEach((url) => URL.revokeObjectURL(url));
    presetThumbsRef.current = {};
  }, []);
  (0, import_react.useEffect)(() => {
    setDetail(null);
    setShowEdited(false);
    setEditedFailed(false);
    setCropEditing(false);
    setCropFrame(null);
    setCropEntry(null);
    setEditGroup("info");
    loadDetail().catch((cause) => setError(String(cause)));
  }, [photoId]);
  (0, import_react.useEffect)(() => {
    setDraftRecipe(detail?.editRecipe ? { ...defaultRecipe(), ...detail.editRecipe } : defaultRecipe());
    setRecipeError(null);
  }, [detail?.editSignature, photoId]);
  const decide = async (verdict) => {
    if (deciding) return;
    setDeciding(true);
    try {
      await onDecide([photoId], verdict);
      await loadDetail();
    } catch (cause) {
      setError(String(cause));
    } finally {
      setDeciding(false);
    }
  };
  const runScore = async () => {
    if (scoring || deciding || cropEditing || draftDirty) return;
    setScoring(true);
    setScoreError(null);
    setScoreNotice(null);
    try {
      const data = await api(`/photo-picker/api/projects/${projectId}/photos/${photoId}/score`, { method: "POST" });
      await loadDetail();
      setEditGroup("info");
      const result = data?.result;
      if (result?.scored > 0) {
        const score = data?.detail?.score;
        const verdict = data?.detail?.verdict;
        setScoreNotice(t("scoreDone").replace("{score}", score === null || score === void 0 ? "\u2014" : Number(score).toFixed(1)).replace("{verdict}", verdictLabel(t, verdict)));
      } else {
        setScoreError(t("scoreFailed"));
      }
      await onScenesUpdated?.();
    } catch (cause) {
      setScoreError(String(cause));
    } finally {
      setScoring(false);
    }
  };
  const setRecipeField = (key, value) => {
    setShowEdited(true);
    setDraftRecipe((current) => ({ ...current, [key]: value }));
  };
  const measureBasePreview = () => {
    if (!detail?.previewUrl) return;
    const image = new Image();
    image.onload = () => {
      if (image.naturalWidth && image.naturalHeight) {
        setCropFrame({ width: image.naturalWidth, height: image.naturalHeight });
      }
    };
    image.src = `${detail.previewUrl}?v=${version}`;
  };
  const enterCrop = () => {
    setEditGroup("basic");
    measureBasePreview();
    setCropEntry({ ...normalizeCrop(draftRecipe.crop) });
    setCropRatio("free");
    setCropSwapped(false);
    setCropFrame(null);
    setCropEditing(true);
  };
  const finishCrop = () => {
    setCropEditing(false);
    setCropFrame(null);
  };
  const completeCrop = () => {
    if (!draftDirty) {
      finishCrop();
      return;
    }
    void saveRecipe();
  };
  const cancelCrop = () => {
    if (cropEntry !== null) {
      setDraftRecipe((current) => ({ ...current, crop: { ...cropEntry } }));
    }
    setCropEditing(false);
    setCropFrame(null);
    setCropRatio("free");
    setCropSwapped(false);
  };
  const applyCropRatio = (id) => {
    setCropRatio(id);
    if (id === "original") {
      setDraftRecipe((current) => ({ ...current, crop: { left: 0, top: 0, width: 1, height: 1 } }));
      return;
    }
    const preset = CROP_RATIOS.find((item) => item.id === id);
    if (!preset?.value) return;
    const aspect = orientedAspect(preset.value, frameAspect, cropSwapped);
    setDraftRecipe((current) => ({ ...current, crop: fitAspect(current.crop, frameAspect, aspect) }));
  };
  const swapCropAspect = () => {
    const next = !cropSwapped;
    setCropSwapped(next);
    const preset = CROP_RATIOS.find((item) => item.id === cropRatio);
    if (!preset?.value) return;
    const aspect = orientedAspect(preset.value, frameAspect, next);
    setDraftRecipe((current) => ({ ...current, crop: fitAspect(current.crop, frameAspect, aspect) }));
  };
  const onCropFrameLoad = (event) => {
    const image = event.currentTarget;
    if (!image.naturalWidth || !image.naturalHeight) return;
    const nextFrame = { width: image.naturalWidth, height: image.naturalHeight };
    setCropFrame(nextFrame);
    if (!cropEditing) return;
    const nextAspect = selectedRatio?.value ? orientedAspect(selectedRatio.value, nextFrame.width / nextFrame.height, cropSwapped) : null;
    setDraftRecipe((current) => {
      const crop = nextAspect === null ? normalizeCrop(current.crop) : fitAspect(current.crop, nextFrame.width / nextFrame.height, nextAspect);
      return JSON.stringify(normalizeCrop(current.crop)) === JSON.stringify(crop) ? current : { ...current, crop };
    });
  };
  const saveRecipe = async () => {
    if (recipeBusy) return;
    setRecipeBusy(true);
    setRecipeError(null);
    try {
      await api(`/photo-picker/api/projects/${projectId}/photos/${photoId}/recipe`, {
        method: "PATCH",
        body: JSON.stringify({ recipe: draftRecipe })
      });
      await loadDetail();
      setShowEdited(true);
      setCropEditing(false);
      setCropFrame(null);
      await onScenesUpdated?.();
    } catch (cause) {
      setRecipeError(String(cause));
    } finally {
      setRecipeBusy(false);
    }
  };
  const resetRecipe = async () => {
    if (recipeBusy) return;
    setRecipeBusy(true);
    setRecipeError(null);
    try {
      await api(`/photo-picker/api/projects/${projectId}/photos/${photoId}/recipe`, {
        method: "PATCH",
        body: JSON.stringify({ recipe: null })
      });
      await loadDetail();
      setShowEdited(true);
      setCropEditing(false);
      setCropFrame(null);
      await onScenesUpdated?.();
    } catch (cause) {
      setRecipeError(String(cause));
    } finally {
      setRecipeBusy(false);
    }
  };
  const index = items.findIndex((item) => item.id === photoId);
  const move = async (delta) => {
    let list = items;
    let next = list[index + delta];
    if (next === void 0 && delta > 0 && typeof needMoreRef.current === "function") {
      list = await needMoreRef.current();
      next = list[index + delta];
    }
    if (next !== void 0) onNavigate(next.id);
  };
  (0, import_react.useEffect)(() => {
    const onKey = (event) => {
      if (cropEditing) return;
      const target = event.target;
      if (target !== null && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "j" || event.key === "ArrowRight") void move(1);
      else if (event.key === "k" || event.key === "ArrowLeft") void move(-1);
      else if (event.key === "p") void decide("keep");
      else if (event.key === "m") void decide("maybe");
      else if (event.key === "x") void decide("reject");
      else if (event.key === "g" && detail?.group !== void 0) onOpenGroup(detail.group.id);
      else if (event.key === " " || event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photoId, index, items, detail, deciding, cropEditing]);
  (0, import_react.useEffect)(() => {
    if (cropEditing) cropPanelRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [cropEditing]);
  (0, import_react.useEffect)(() => {
    return () => {
      if (draftPreviewUrlRef.current !== null) {
        URL.revokeObjectURL(draftPreviewUrlRef.current);
        draftPreviewUrlRef.current = null;
      }
      if (cropFrameUrlRef.current !== null) {
        URL.revokeObjectURL(cropFrameUrlRef.current);
        cropFrameUrlRef.current = null;
      }
    };
  }, [photoId]);
  (0, import_react.useEffect)(() => {
    if (cropEditing) return;
    if (!detail || !draftDirty) {
      if (draftPreviewUrlRef.current !== null) {
        URL.revokeObjectURL(draftPreviewUrlRef.current);
        draftPreviewUrlRef.current = null;
        setDraftPreviewUrl(null);
      }
      return;
    }
    if (draftIsIdentity) {
      if (draftPreviewUrlRef.current !== null) {
        URL.revokeObjectURL(draftPreviewUrlRef.current);
        draftPreviewUrlRef.current = null;
        setDraftPreviewUrl(null);
      }
      setShowEdited(false);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/photo-picker/api/projects/${projectId}/photos/${photoId}/edit-preview`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ recipe: draftRecipe }),
          signal: controller.signal
        });
        if (!response.ok) {
          const body = await response.json().catch(() => void 0);
          throw new Error(body?.error?.message ?? response.statusText);
        }
        const blob = await response.blob();
        if (controller.signal.aborted) return;
        const url = URL.createObjectURL(blob);
        if (draftPreviewUrlRef.current !== null) URL.revokeObjectURL(draftPreviewUrlRef.current);
        draftPreviewUrlRef.current = url;
        setDraftPreviewUrl(url);
        setShowEdited(true);
        setRecipeError(null);
      } catch (cause) {
        if (!controller.signal.aborted && cause?.name !== "AbortError") {
          setRecipeError(String(cause));
        }
      }
    }, 220);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [draftRecipe, draftDirty, draftIsIdentity, detail?.editSignature, photoId, cropEditing]);
  (0, import_react.useEffect)(() => {
    if (!cropEditing || !detail || cropBaseIdentity) {
      if (cropFrameUrlRef.current !== null) {
        URL.revokeObjectURL(cropFrameUrlRef.current);
        cropFrameUrlRef.current = null;
        setCropFrameUrl(null);
      }
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/photo-picker/api/projects/${projectId}/photos/${photoId}/edit-preview`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ recipe: { ...draftRecipe, crop: { left: 0, top: 0, width: 1, height: 1 } } }),
          signal: controller.signal
        });
        if (!response.ok) {
          const body = await response.json().catch(() => void 0);
          throw new Error(body?.error?.message ?? response.statusText);
        }
        const blob = await response.blob();
        if (controller.signal.aborted) return;
        const url = URL.createObjectURL(blob);
        if (cropFrameUrlRef.current !== null) URL.revokeObjectURL(cropFrameUrlRef.current);
        cropFrameUrlRef.current = url;
        setCropFrameUrl(url);
      } catch (cause) {
        if (!controller.signal.aborted && cause?.name !== "AbortError") {
          setRecipeError(String(cause));
        }
      }
    }, 220);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [cropEditing, cropBaseIdentity, cropBaseKey, detail?.editSignature, photoId]);
  if (error !== null) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error });
  if (detail === null) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "loading", title: t("loading") });
  const dimensions = detail.dimensions ?? {};
  const recipe = detail.editRecipe ?? null;
  const editedUrl = `/photo-picker/media/edit/${projectId}/${photoId}?v=${version}&e=${detail.editSignature ?? "none"}`;
  const draftPreviewing = draftPreviewUrl !== null && draftDirty && !draftIsIdentity;
  const canCompare = (recipe !== null || draftPreviewing) && !editedFailed;
  const showingEdited = showEdited && canCompare;
  const imageSrc = showingEdited && draftPreviewing ? draftPreviewUrl : showingEdited ? editedUrl : `${detail.previewUrl}?v=${version}`;
  const cropSrc = cropFrameUrl ?? `${detail.previewUrl}?v=${version}`;
  const stageSrc = cropEditing ? cropSrc : imageSrc;
  const sceneText = Array.isArray(detail.scenes) ? detail.scenes.map((scene) => sceneLabel(t, scene)).join(" \xB7 ") : "";
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "pp-single", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-single-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BackButton, { label: t("backToWall"), onClick: onClose }),
      detail.group !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => onOpenGroup(detail.group.id), children: t("groupCompare") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
        index + 1,
        " / ",
        items.length
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-pill", "data-tone": detail.verdict, children: verdictLabel(t, detail.verdict) }),
      detail.score !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
        t("scoreLabel"),
        " ",
        detail.score
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-muted", style: { marginLeft: "auto" }, children: detail.relPath })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-single-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-single-visual", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `pp-stage${cropEditing ? " pp-stage-cropping" : ""}`, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-stage-frame", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "img",
            {
              src: stageSrc,
              alt: detail.relPath,
              onLoad: cropEditing ? onCropFrameLoad : void 0,
              onError: () => {
                if (showingEdited && !cropEditing) setEditedFailed(true);
              }
            }
          ),
          !cropEditing && sceneText !== "" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-stage-scenes", title: sceneText, children: sceneText }),
          cropEditing && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            CropOverlay,
            {
              t,
              crop: draftRecipe.crop,
              frameAspect,
              aspect: cropAspect,
              onChange: (crop) => {
                setShowEdited(true);
                setDraftRecipe((current) => ({ ...current, crop }));
              }
            }
          ),
          !cropEditing && showGrid && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-guide pp-guide-grid", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "v", style: { left: "33.333%" } }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "v", style: { left: "66.666%" } }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "h", style: { top: "33.333%" } }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "h", style: { top: "66.666%" } })
          ] }),
          !cropEditing && showCross && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-guide pp-guide-cross", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "v", style: { left: "50%" } }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "h", style: { top: "50%" } })
          ] }),
          !cropEditing && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-stage-tools", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                className: "pp-tool-btn",
                "aria-pressed": showGrid,
                onClick: () => {
                  const next = !showGrid;
                  setShowGrid(next);
                  storeGuide("photoPicker.gridGuide", next);
                },
                children: t("gridGuide")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                className: "pp-tool-btn",
                "aria-pressed": showCross,
                onClick: () => {
                  const next = !showCross;
                  setShowCross(next);
                  storeGuide("photoPicker.crossGuide", next);
                },
                children: t("crossGuide")
              }
            )
          ] }),
          !cropEditing && canCompare && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "pp-photo-badge",
              "aria-pressed": showingEdited,
              title: t("editToggleHint"),
              onClick: () => setShowEdited((value) => !value),
              children: showingEdited ? t("editAfter") : t("editBefore")
            }
          )
        ] }) }),
        cropEditing && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-crop-panel", ref: cropPanelRef, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-crop-panel-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: t("cropTitle") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-muted", children: t("cropHint") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-crop-angle", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("editRotate") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                className: "pp-crop-angle-range",
                type: "range",
                min: -5,
                max: 5,
                step: 0.1,
                value: Number(draftRecipe?.rotate ?? 0),
                onChange: (event) => setRecipeField("rotate", Number(event.target.value))
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-crop-angle-value", children: [
              Number(draftRecipe?.rotate ?? 0).toFixed(1),
              "\xB0"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-crop-ratios", children: CROP_RATIOS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              type: "button",
              className: `pp-crop-ratio${cropRatio === preset.id ? " active" : ""}`,
              onClick: () => applyCropRatio(preset.id),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CropRatioIcon, { id: preset.id }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: preset.id === "free" ? t("cropFree") : preset.id === "original" ? t("cropOriginal") : cropRatioLabel(preset.id, frameAspect, cropSwapped) })
              ]
            },
            preset.id
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-crop-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "pp-crop-action", onClick: cancelCrop, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m4 4 8 8M12 4l-8 8", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("cropCancel") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "pp-crop-action", disabled: cropRatio === "free" || cropRatio === "original" || cropRatio === "1:1", onClick: swapCropAspect, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-crop-action-glyph", children: "\u21C4" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("cropSwap") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "pp-crop-action pp-crop-action-primary", onClick: completeCrop, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m3.2 8.4 3 3 6.6-7", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round", strokeLinejoin: "round" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("cropFinish") })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("aside", { className: "pp-card pp-panel pp-single-panel", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { style: { flex: 1 }, disabled: deciding || scoring, onClick: () => decide("keep"), children: t("keep") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { style: { flex: 1 }, disabled: deciding || scoring, onClick: () => decide("maybe"), children: t("maybe") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "danger", style: { flex: 1 }, disabled: deciding || scoring, onClick: () => decide("reject"), children: t("reject") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { justifyContent: "space-between" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { gap: 6 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", onClick: () => setSceneEditorOpen(true), children: t("editScenes") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              Button,
              {
                size: "sm",
                disabled: scoring || deciding || cropEditing || draftDirty,
                title: draftDirty ? t("scoreSaveFirst") : void 0,
                onClick: () => {
                  void runScore();
                },
                children: scoring ? t("aiScoring") : detail.score === null || detail.score === void 0 ? t("aiScore") : t("aiRescore")
              }
            )
          ] }),
          recipe !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-chip", children: detail.editSource === "human" ? t("editRecipeHuman") : t("editRecipeAi") })
        ] }),
        scoreNotice !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-score-notice", role: "status", children: scoreNotice }),
        scoreError !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: scoreError }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          Tabs,
          {
            label: t("editTools"),
            items: [
              { value: "info", label: t("editToolInfo"), disabled: cropEditing },
              { value: "basic", label: t("editToolBasic") },
              { value: "curves", label: t("editToolCurves"), disabled: cropEditing },
              { value: "presets", label: t("editToolPresets"), disabled: cropEditing }
            ],
            value: editGroup,
            onChange: setEditGroup
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-edit-group", children: [
          editGroup === "basic" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
            recipe === null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: t("editNoRecipe") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-recipe-editor-grid", children: RECIPE_CONTROLS.filter((control) => !(cropEditing && control.key === "rotate")).map((control) => {
              const value = Number(draftRecipe?.[control.key] ?? 0);
              const display = `${control.signed && value > 0 ? "+" : ""}${value.toFixed(control.digits)}${control.unit}`;
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-recipe-control", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-recipe-control-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t(control.label) }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-recipe-value", children: display })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    className: "pp-range",
                    type: "range",
                    min: control.min,
                    max: control.max,
                    step: control.step,
                    value,
                    onChange: (event) => setRecipeField(control.key, Number(event.target.value))
                  }
                )
              ] }, control.key);
            }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-crop-summary", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-muted", children: [
                t("editRecipeCropReadonly"),
                "\uFF1A",
                draftCrop.width === 1 && draftCrop.height === 1 ? t("editCropNone") : `${Math.round(draftCrop.width * 100)}% \xD7 ${Math.round(draftCrop.height * 100)}% \xB7 ${t("editCropLeft")} ${Math.round(draftCrop.left * 100)}% \xB7 ${t("editCropTop")} ${Math.round(draftCrop.top * 100)}%`
              ] }),
              !cropEditing && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", onClick: enterCrop, children: t("cropEdit") })
            ] })
          ] }),
          editGroup === "curves" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-curve-section", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-section-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", children: t("curveTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-muted", children: t("curveHint") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CurveEditor, { t, curves: draftRecipe?.curves, onChange: applyCurves })
          ] }),
          editGroup === "presets" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-curve-preset-block", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: t("curveBuiltinPresets") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-preset-grid", children: BUILTIN_CURVE_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                PresetCard,
                {
                  name: t(preset.nameKey),
                  title: t(preset.descriptionKey),
                  thumb: presetThumbs[preset.id],
                  onClick: () => applyCurves(preset.curves)
                },
                preset.id
              )) })
            ] }),
            stylePresets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-curve-preset-block", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: t("curveMyPresets") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-preset-grid", children: stylePresets.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-preset-card-wrap", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  PresetCard,
                  {
                    name: preset.name,
                    title: preset.description || preset.name,
                    thumb: presetThumbs[`style:${preset.id}`],
                    badge: preset.analysis?.source === "ai" ? t("styleSourceAi") : t("styleSourceLocal"),
                    onClick: () => applyCurves(preset.curves, preset.saturation)
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "ghost", onClick: () => {
                  void removeStylePreset(preset.id);
                }, children: t("deleteTemplate") })
              ] }, preset.id)) })
            ] }),
            styleError !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: styleError }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: t("editPresetsHint") })
          ] }),
          editGroup === "info" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-meters", children: Object.keys(DIMENSION_LABELS).map((key) => {
              const value = dimensions[key];
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-meter", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-muted", children: t(DIMENSION_LABELS[key]) }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-meter-track", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-meter-fill", style: { width: `${Math.max(0, Math.min(10, value ?? 0)) * 10}%` } }) }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: value === null || value === void 0 ? "\u2014" : value })
              ] }, key);
            }) }),
            detail.subject !== null && detail.subject !== void 0 && detail.subject !== "" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", style: { marginBottom: 4 }, children: t("subject") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-subject", children: detail.subject })
            ] }),
            detail.caption !== null && detail.caption !== void 0 && detail.caption !== "" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", style: { marginBottom: 4 }, children: t("caption") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-caption", children: detail.caption })
            ] }),
            detail.reason !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", style: { marginBottom: 4 }, children: t("reason") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-reason", children: detail.reason })
            ] }),
            (detail.postProcessing ?? []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", style: { marginBottom: 6 }, children: t("postProcessing") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-chips", children: detail.postProcessing.map((code) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-chip", children: postProcessingLabel(t, code) }, code)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-kbd", children: t("keyboardHint") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-muted", children: [
              detail.width,
              " \xD7 ",
              detail.height,
              detail.group !== void 0 ? ` \xB7 ${t("groupRank").replace("{rank}", String(detail.group.rank)).replace("{size}", String(detail.group.size))}` : ""
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-edit-footer", children: [
          recipeError !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: recipeError }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-recipe-actions", children: [
            detail.editSource === "human" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "ghost", disabled: recipeBusy, onClick: () => {
              void resetRecipe();
            }, children: t("editRecipeReset") }),
            !cropEditing && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              Button,
              {
                variant: "primary",
                size: "sm",
                disabled: recipeBusy || !draftDirty,
                onClick: () => {
                  void saveRecipe();
                },
                children: t("editRecipeSave")
              }
            )
          ] })
        ] })
      ] })
    ] }),
    sceneEditorOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      SceneEditor,
      {
        t,
        projectId,
        photoId,
        detail,
        onClose: () => setSceneEditorOpen(false),
        onSaved: async () => {
          await loadDetail();
          await onScenesUpdated?.();
        }
      }
    )
  ] });
}
function ExportDialog({ t, projectId, onClose, onDone }) {
  const [dest, setDest] = (0, import_react.useState)("");
  const [buckets, setBuckets] = (0, import_react.useState)(["keep", "maybe"]);
  const [mode, setMode] = (0, import_react.useState)("hardlink");
  const [applyEdits, setApplyEdits] = (0, import_react.useState)(false);
  const [preview, setPreview] = (0, import_react.useState)(null);
  const [result, setResult] = (0, import_react.useState)(null);
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [running, setRunning] = (0, import_react.useState)(false);
  const [choosing, setChoosing] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  const progress = useVirtualExportProgress(running, preview);
  const toggleBucket = (bucket) => setBuckets((current) => current.includes(bucket) ? current.filter((item) => item !== bucket) : [...current, bucket]);
  const toggleEdits = (checked) => {
    setApplyEdits(checked);
    setPreview(null);
  };
  const choose = async () => {
    if (choosing) return;
    setChoosing(true);
    try {
      const picked = await api("/photo-picker/api/fs/choose", { method: "POST" });
      setDest(picked.path);
    } catch (cause) {
      setError(String(cause));
    } finally {
      setChoosing(false);
    }
  };
  const execute = async (action) => {
    setBusy(true);
    if (action === "run") setRunning(true);
    setError(null);
    try {
      const data = await api(`/photo-picker/api/projects/${projectId}/export/${action}`, {
        method: "POST",
        body: JSON.stringify({ dest, buckets, mode: applyEdits ? "copy" : mode, edit: applyEdits ? "recipe" : "none" })
      });
      if (action === "preview") setPreview(data);
      else {
        setResult(data);
        setPreview(null);
        onDone?.(data);
      }
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
      setRunning(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(ModalShell, { title: t("exportTitle"), closeLabel: t("close"), onClose, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-form", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("exportDest") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { alignItems: "stretch" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              value: dest,
              onChange: (event) => setDest(event.target.value),
              placeholder: t("destPlaceholder"),
              className: "pp-input",
              style: { flex: 1 }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: choosing, onClick: choose, children: choosing ? t("choosingFolder") : t("exportChoose") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-export-fields", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-export-label", children: t("exportBuckets") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-option-group", children: ["keep", "maybe", "reject"].map((bucket) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: buckets.includes(bucket), onChange: () => toggleBucket(bucket) }),
          verdictLabel(t, bucket)
        ] }, bucket)) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-export-label", children: t("exportMode") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-option-group", role: "radiogroup", "aria-label": t("exportMode"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "radio", name: "project-export-mode", value: "hardlink", disabled: applyEdits, checked: !applyEdits && mode === "hardlink", onChange: () => setMode("hardlink") }),
            t("exportHardlink")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "radio", name: "project-export-mode", value: "copy", disabled: applyEdits, checked: applyEdits || mode === "copy", onChange: () => setMode("copy") }),
            t("exportCopy")
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-export-label", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-option-group pp-option-group-span", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: applyEdits, onChange: (event) => toggleEdits(event.target.checked) }),
          t("editExport")
        ] }) })
      ] }),
      applyEdits && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-callout", children: t("editExportHint") })
    ] }),
    running && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ExportProgress, { t, progress }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: busy || dest === "", onClick: () => execute("preview"), children: t("exportPreview") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", disabled: busy || dest === "" || preview === null, onClick: () => execute("run"), children: t("exportRun") })
    ] }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-error", children: error }),
    preview !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-callout", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        Object.entries(preview.counts).map(([bucket, count]) => `${verdictLabel(t, bucket)} ${count}`).join(" \xB7 "),
        " \xB7 ",
        (preview.totalBytes / 1024 / 1024).toFixed(1),
        " MB"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { marginTop: 4 }, children: [
        t("exportSkipped"),
        " ",
        preview.skippedExisting,
        " \xB7 ",
        t("exportConflict"),
        " ",
        preview.conflictCount,
        " \xB7 ",
        preview.sameVolume ? t("exportSameVolume") : t("exportCrossVolume")
      ] }),
      preview.editedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { marginTop: 4 }, children: [
        t("editExport"),
        ": ",
        preview.editedCount
      ] })
    ] }),
    result !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-callout", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        t("exportResult"),
        ": ",
        Object.entries(result.counts).map(([bucket, count]) => `${verdictLabel(t, bucket)} ${count}`).join(" \xB7 ")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { marginTop: 4, wordBreak: "break-all" }, children: [
        t("manifest"),
        ": ",
        result.manifestPath
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-actions", style: { marginTop: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        Button,
        {
          onClick: () => api("/photo-picker/api/fs/reveal", {
            method: "POST",
            body: JSON.stringify({ path: result.manifestPath ?? dest })
          }).catch((cause) => setError(String(cause))),
          children: t("revealInFinder")
        }
      ) }),
      result.failureCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-error", style: { marginTop: 4 }, children: [
        t("exportConflict"),
        ": ",
        result.failureCount
      ] })
    ] })
  ] });
}
function GroupCompare({ t, projectId, groupId, version, onNavigate, onClose, onDecided }) {
  const [groups, setGroups] = (0, import_react.useState)([]);
  const [detail, setDetail] = (0, import_react.useState)(null);
  const [selected, setSelected] = (0, import_react.useState)(0);
  const [page, setPage] = (0, import_react.useState)(0);
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    api(`/photo-picker/api/projects/${projectId}/groups?limit=200`).then((data) => setGroups(data.items)).catch(() => {
    });
  }, [projectId]);
  (0, import_react.useEffect)(() => {
    setDetail(null);
    setSelected(0);
    setPage(0);
    api(`/photo-picker/api/projects/${projectId}/groups/${groupId}`).then(setDetail).catch((cause) => setError(String(cause)));
  }, [groupId]);
  const index = groups.findIndex((group) => group.id === groupId);
  const switchGroup = (delta) => {
    const next = groups[index + delta];
    if (next !== void 0) onNavigate(next.id);
  };
  const decide = async (verdict, ids) => {
    setBusy(true);
    try {
      await api(`/photo-picker/api/projects/${projectId}/decisions`, {
        method: "POST",
        body: JSON.stringify({ photoIds: ids, verdict })
      });
      await onDecided?.();
      onClose();
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
    }
  };
  const confirm = async () => {
    if (detail === null) return;
    const chosen = detail.members[selected];
    setBusy(true);
    try {
      await api(`/photo-picker/api/projects/${projectId}/decisions`, {
        method: "POST",
        body: JSON.stringify({ photoIds: detail.members.map((member) => member.id), verdict: "reject" })
      });
      if (chosen !== void 0) {
        await api(`/photo-picker/api/projects/${projectId}/decisions`, {
          method: "POST",
          body: JSON.stringify({ photoIds: [chosen.id], verdict: "keep" })
        });
      }
      await onDecided?.();
      onClose();
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
    }
  };
  (0, import_react.useEffect)(() => {
    const onKey = (event) => {
      const target = event.target;
      if (target !== null && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "Escape" || event.key === " ") onClose();
      else if (event.key === "ArrowLeft") switchGroup(-1);
      else if (event.key === "ArrowRight") switchGroup(1);
      else if (event.key === "Enter") confirm();
      else if (event.key === "x" || event.key === "X") {
        if (detail !== null) decide("reject", detail.members.map((member) => member.id));
      } else if (/^[1-6]$/.test(event.key) && detail !== null) {
        const position = page * 6 + Number(event.key) - 1;
        if (position < detail.members.length) setSelected(position);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detail, selected, index, groups, page]);
  if (error !== null) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error });
  if (detail === null) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "loading", title: t("loading") });
  const kindLabel = detail.kind === "burst" ? t("groupKindBurst") : t("groupKindScene");
  const pageCount = Math.max(1, Math.ceil(detail.members.length / 6));
  const pageStart = page * 6;
  const visible = detail.members.slice(pageStart, pageStart + 6);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "pp-single", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-single-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BackButton, { label: t("backToWall"), onClick: onClose }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-chip", children: kindLabel }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
        detail.size,
        " ",
        t("photos")
      ] }),
      pageCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
        page + 1,
        " / ",
        pageCount
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-muted", children: index >= 0 ? `${index + 1} / ${groups.length}` : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { marginLeft: "auto", display: "flex", gap: 6 }, children: [
        pageCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", "aria-label": t("previousPage"), title: t("previousPage"), disabled: page === 0, onClick: () => {
            setPage(page - 1);
            setSelected(pageStart - 6);
          }, children: "\u2039" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", "aria-label": t("nextPage"), title: t("nextPage"), disabled: page >= pageCount - 1, onClick: () => {
            setPage(page + 1);
            setSelected(pageStart + 6);
          }, children: "\u203A" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", "aria-label": t("previousGroup"), title: t("previousGroup"), disabled: index <= 0, onClick: () => switchGroup(-1), children: "\u2190" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", "aria-label": t("nextGroup"), title: t("nextGroup"), disabled: index < 0 || index >= groups.length - 1, onClick: () => switchGroup(1), children: "\u2192" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-compare-grid", children: visible.map((member, localPosition) => {
      const position = pageStart + localPosition;
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: `pp-compare-card${position === selected ? " selected" : ""}`,
          onClick: () => setSelected(position),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: `${member.thumbUrl}?v=${version}`, alt: member.relPath, loading: "lazy" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-edit-badge", children: [
              "#",
              position + 1,
              member.score !== null && member.score !== void 0 ? ` \xB7 ${Number(member.score).toFixed(1)}` : ""
            ] }),
            member.humanVerdict !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-pill", style: { position: "absolute", right: 8, bottom: 8, background: "rgba(0,0,0,.62)", color: "#fff" }, children: verdictLabel(t, member.humanVerdict) })
          ]
        },
        member.id
      );
    }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "danger", disabled: busy, onClick: () => decide("reject", detail.members.map((member) => member.id)), children: t("groupRejectAll") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", disabled: busy, onClick: confirm, children: t("groupConfirm") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-kbd", children: t("groupHint") })
  ] });
}
function CalibrationSection({ t, projectId, onApplied }) {
  const [phase, setPhase] = (0, import_react.useState)("idle");
  const [items, setItems] = (0, import_react.useState)([]);
  const [index, setIndex] = (0, import_react.useState)(0);
  const [labels, setLabels] = (0, import_react.useState)([]);
  const [report, setReport] = (0, import_react.useState)(null);
  const [latest, setLatest] = (0, import_react.useState)(null);
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [applied, setApplied] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    api(`/photo-picker/api/projects/${projectId}/calibration`).then(setLatest).catch(() => {
    });
  }, [projectId]);
  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      const sample = await api(`/photo-picker/api/projects/${projectId}/calibration/sample?size=80`);
      if (sample.items.length === 0) {
        setError(t("calibrationNoSample"));
        return;
      }
      setItems(sample.items);
      setIndex(0);
      setLabels([]);
      setReport(null);
      setApplied(false);
      setPhase("blind");
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
    }
  };
  const submit = async (allLabels) => {
    setBusy(true);
    try {
      const computed = await api(`/photo-picker/api/projects/${projectId}/calibration`, {
        method: "POST",
        body: JSON.stringify({ labels: allLabels })
      });
      setReport(computed);
      setLatest(computed);
      setPhase("report");
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
    }
  };
  const label = async (verdict) => {
    const item = items[index];
    if (item === void 0) return;
    const nextLabels = [...labels, { photoId: item.id, verdict }];
    setLabels(nextLabels);
    if (index + 1 < items.length) {
      setIndex(index + 1);
      return;
    }
    await submit(nextLabels);
  };
  const apply2 = async () => {
    const source = report ?? latest?.metrics;
    if (source === null || source === void 0) return;
    const keep = source.suggestedKeep;
    const maybe = source.suggestedMaybe;
    if (keep === void 0) return;
    setBusy(true);
    try {
      await api(`/photo-picker/api/projects/${projectId}`, {
        method: "PATCH",
        body: JSON.stringify({ thresholdKeep: keep, thresholdMaybe: maybe })
      });
      setApplied(true);
      onApplied?.();
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
    }
  };
  const summary = (data) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-calibration-summary", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-stats", children: [
      [t("calibrationPrecision"), (data.keep?.precision ?? 0).toFixed(2)],
      [t("calibrationRecall"), (data.keep?.recall ?? 0).toFixed(2)],
      [t("calibrationF1"), (data.keep?.f1 ?? 0).toFixed(2)],
      [t("calibrationAgreement"), `${((data.agreement ?? 0) * 100).toFixed(0)}%`]
    ].map(([label2, value]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-stat", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-stat-value", children: value }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-stat-label", children: label2 })
    ] }, String(label2))) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { alignItems: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
        t("calibrationSuggested"),
        ": ",
        verdictLabel(t, "keep"),
        " \u2265 ",
        data.suggestedKeep,
        " \xB7 ",
        verdictLabel(t, "maybe"),
        " \u2265 ",
        data.suggestedMaybe
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: busy, onClick: apply2, children: applied ? t("calibrationApplied") : t("calibrationApply") })
    ] })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Card, { className: "pp-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { alignItems: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", children: t("calibration") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: busy, onClick: start, children: t("calibrationStart") }),
      phase === "idle" && latest?.metrics !== null && latest?.metrics !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-muted", style: { marginLeft: "auto" }, children: [
        t("calibrationLast"),
        ": ",
        latest.sampleSize,
        " ",
        t("photos")
      ] })
    ] }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error }),
    phase === "idle" && latest?.metrics !== null && latest?.metrics !== void 0 && summary(latest.metrics),
    phase === "blind" && items[index] !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "grid", gap: 12 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { alignItems: "center" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-chip", children: t("calibrationProgress").replace("{n}", String(index + 1)).replace("{total}", String(items.length)) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-muted", style: { marginLeft: "auto" }, children: t("calibrationHint") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CloseButton, { label: t("close"), onClick: () => setPhase("idle") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-stage", style: { minHeight: 0, padding: 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: items[index].previewUrl, alt: items[index].relPath }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: busy, onClick: () => label("keep"), children: t("keep") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: busy, onClick: () => label("maybe"), children: t("maybe") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "danger", disabled: busy, onClick: () => label("reject"), children: t("reject") })
      ] })
    ] }),
    phase === "report" && report !== null && summary(report)
  ] });
}
function SettingsDrawer({ t, detail, onClose, onSaved, onRunStage }) {
  const [form, setForm] = (0, import_react.useState)(() => ({
    modelRoute: detail.modelRoute ?? "deepseek-official",
    modelId: detail.modelId ?? "deepseek-flash",
    concurrency: String(detail.concurrency ?? 8),
    budgetCny: String(detail.budgetCny ?? 30),
    gridCols: String(detail.gridCols ?? 4),
    gridRows: String(detail.gridRows ?? 4),
    thresholdKeep: String(detail.thresholdKeep ?? 7.5),
    thresholdMaybe: String(detail.thresholdMaybe ?? 6),
    groupBurstSeconds: String(detail.groupBurstSeconds ?? 2),
    groupBurstHamming: String(detail.groupBurstHamming ?? 12),
    groupSceneSeconds: String(detail.groupSceneSeconds ?? 60),
    groupSceneHamming: String(detail.groupSceneHamming ?? 6),
    stagePause: detail.stagePause === true,
    offpeakOnly: detail.offpeakOnly === true
  }));
  const [prompt, setPrompt] = (0, import_react.useState)(null);
  const [routes, setRoutes] = (0, import_react.useState)([]);
  const [models, setModels] = (0, import_react.useState)([]);
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [saved, setSaved] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    api(`/photo-picker/api/prompt?project=${detail.id}`).then(setPrompt).catch(() => {
    });
    api("/photo-picker/api/model-routes").then((data) => {
      const nextRoutes = Array.isArray(data) ? data : [];
      setRoutes(nextRoutes);
      const current = nextRoutes.find((route) => route.id === (detail.modelRoute ?? "deepseek-official"));
      if (current !== void 0) setModels(current.models ?? []);
      else {
        api(`/photo-picker/api/models?route=${encodeURIComponent(detail.modelRoute ?? "deepseek-official")}`).then((result) => setModels(result.models ?? [])).catch(() => {
        });
      }
    }).catch(() => {
      api(`/photo-picker/api/models?route=${encodeURIComponent(detail.modelRoute ?? "deepseek-official")}`).then((data) => setModels(data.models ?? [])).catch(() => {
      });
    });
  }, [detail.id]);
  const changeRoute = async (routeId) => {
    set("modelRoute", routeId);
    try {
      const data = await api(`/photo-picker/api/models?route=${encodeURIComponent(routeId)}`);
      const nextModels = (data.models ?? []).filter((model) => !Array.isArray(model.inputModalities) || model.inputModalities.includes("image"));
      setModels(nextModels);
      if (!nextModels.some((model) => model.id === form.modelId)) {
        set("modelId", nextModels[0]?.id ?? "");
      }
    } catch (cause) {
      setError(String(cause));
    }
  };
  const set = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };
  const save = async () => {
    setBusy(true);
    setError(null);
    try {
      await api(`/photo-picker/api/projects/${detail.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          modelRoute: form.modelRoute,
          modelId: form.modelId,
          concurrency: Number(form.concurrency),
          budgetCny: Number(form.budgetCny),
          gridCols: Number(form.gridCols),
          gridRows: Number(form.gridRows),
          thresholdKeep: Number(form.thresholdKeep),
          thresholdMaybe: Number(form.thresholdMaybe),
          groupBurstSeconds: Number(form.groupBurstSeconds),
          groupBurstHamming: Number(form.groupBurstHamming),
          groupSceneSeconds: Number(form.groupSceneSeconds),
          groupSceneHamming: Number(form.groupSceneHamming),
          stagePause: form.stagePause,
          offpeakOnly: form.offpeakOnly
        })
      });
      setSaved(true);
      onSaved?.();
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DrawerShell, { title: t("settingsTitle"), closeLabel: t("close"), onClose, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-form", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", children: t("settingsBasic") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("modelRoute") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("select", { value: form.modelRoute, onChange: (event) => {
        void changeRoute(event.target.value);
      }, className: "pp-select", children: (routes.length === 0 ? [{ id: form.modelRoute, name: form.modelRoute }] : routes).map((route) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: route.id, children: [
        route.name ?? route.id,
        " (",
        route.id,
        ")"
      ] }, route.id)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("model") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("select", { value: form.modelId, onChange: (event) => set("modelId", event.target.value), className: "pp-select", children: (models.length === 0 ? [{ id: form.modelId, name: form.modelId }] : models).map((model) => {
        const supportsImage = Array.isArray(model.inputModalities) ? model.inputModalities.includes("image") : true;
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: model.id, disabled: !supportsImage, children: [
          model.name ?? model.id,
          supportsImage ? "" : ` \u2014 ${t("settingsNoImageModel")}`
        ] }, model.id);
      }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("concurrency") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.concurrency, onChange: (event) => set("concurrency", event.target.value), className: "pp-input" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("budget") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.budgetCny, onChange: (event) => set("budgetCny", event.target.value), className: "pp-input" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-section-title", children: [
      t("gridSize"),
      " / ",
      t("thresholds")
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("gridCols") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.gridCols, onChange: (event) => set("gridCols", event.target.value), className: "pp-input" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("gridRows") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.gridRows, onChange: (event) => set("gridRows", event.target.value), className: "pp-input" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("thresholdKeep") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.thresholdKeep, onChange: (event) => set("thresholdKeep", event.target.value), className: "pp-input" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("thresholdMaybe") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.thresholdMaybe, onChange: (event) => set("thresholdMaybe", event.target.value), className: "pp-input" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", children: t("grouping") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("burstSeconds") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.groupBurstSeconds, onChange: (event) => set("groupBurstSeconds", event.target.value), className: "pp-input" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("burstHamming") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.groupBurstHamming, onChange: (event) => set("groupBurstHamming", event.target.value), className: "pp-input" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("sceneSeconds") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.groupSceneSeconds, onChange: (event) => set("groupSceneSeconds", event.target.value), className: "pp-input" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("sceneHamming") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { value: form.groupSceneHamming, onChange: (event) => set("groupSceneHamming", event.target.value), className: "pp-input" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", children: t("runOptions") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-checks", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: form.stagePause, onChange: (event) => set("stagePause", event.target.checked) }),
        t("stagePause")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: form.offpeakOnly, onChange: (event) => set("offpeakOnly", event.target.checked) }),
        t("offpeak")
      ] })
    ] }),
    prompt !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("summary", { className: "pp-muted", style: { cursor: "pointer" }, children: [
        t("promptSection"),
        " \xB7 ",
        prompt.version,
        " \xB7 ",
        t("viewPrompt")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("pre", { children: [
        prompt.prompts.gridUser,
        "\n\n---\n\n",
        prompt.prompts.rankUser,
        "\n\n---\n\n",
        prompt.prompts.scoreUser
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-section-title", children: t("rerunStages") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-actions", children: ["preprocess", "grid", "rank", "score"].map((stage) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Button, { onClick: () => onRunStage?.(stage), children: [
      t("rerun"),
      " ",
      stageLabel(t, stage)
    ] }, stage)) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-callout", children: t("sceneRescoreHint") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-callout", children: t("settingsHint") }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-modal-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", disabled: busy, onClick: save, children: t("save") }),
      saved && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-muted", children: t("saved") })
    ] })
  ] }) });
}
function ProjectDetail({ t, id, onBack }) {
  const [detail, setDetail] = (0, import_react.useState)(null);
  const [stats, setStats] = (0, import_react.useState)(null);
  const [progress, setProgress] = (0, import_react.useState)(null);
  const [checkpoints, setCheckpoints] = (0, import_react.useState)([]);
  const [pipelineEvent, setPipelineEvent] = (0, import_react.useState)(null);
  const [singleStepsOpen, setSingleStepsOpen] = (0, import_react.useState)(false);
  const [aiRuns, setAiRuns] = (0, import_react.useState)([]);
  const [aiRunsTotal, setAiRunsTotal] = (0, import_react.useState)(0);
  const [aiRunsLoading, setAiRunsLoading] = (0, import_react.useState)(false);
  const [runTab, setRunTab] = (0, import_react.useState)("checkpoints");
  const [noticeDismissed, setNoticeDismissed] = (0, import_react.useState)(false);
  const [exporting, setExporting] = (0, import_react.useState)(false);
  const [exportNotice, setExportNotice] = (0, import_react.useState)(null);
  const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
  const [focusMode, setFocusMode] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  const refresh = async () => {
    try {
      const [project, points, statistics, runs] = await Promise.all([
        api(`/photo-picker/api/projects/${id}`),
        api(`/photo-picker/api/projects/${id}/checkpoints`),
        api(`/photo-picker/api/projects/${id}/stats`),
        api(`/photo-picker/api/projects/${id}/ai-runs?limit=20&offset=0`)
      ]);
      setDetail(project);
      setCheckpoints(points);
      setStats(statistics);
      setAiRuns(runs.items ?? []);
      setAiRunsTotal(Number(runs.total ?? 0));
      setError(null);
    } catch (cause) {
      setError(String(cause));
    }
  };
  (0, import_react.useEffect)(() => {
    refresh();
    const events = new EventSource(`/photo-picker/api/projects/${id}/events`);
    events.onmessage = (message) => {
      const event = JSON.parse(message.data);
      if (event.pipeline === true) setPipelineEvent(event);
      else if (event.stage !== void 0) setProgress(event);
      if (event.done === true) refresh();
    };
    return () => events.close();
  }, [id]);
  const run = async (stage, action = "start") => {
    try {
      await api(`/photo-picker/api/projects/${id}/actions`, {
        method: "POST",
        body: JSON.stringify({ stage, action })
      });
    } catch (cause) {
      setError(String(cause));
    }
  };
  (0, import_react.useEffect)(() => {
    if (pipelineEvent !== null && pipelineEvent.stage === "pipeline" && (pipelineEvent.result !== void 0 || pipelineEvent.error !== void 0)) {
      setNoticeDismissed(false);
    }
  }, [pipelineEvent]);
  const runAll = async () => {
    try {
      setPipelineEvent({ stage: "pipeline", phase: "start" });
      await api(`/photo-picker/api/projects/${id}/actions`, {
        method: "POST",
        body: JSON.stringify({ action: "run_all" })
      });
    } catch (cause) {
      setError(String(cause));
    }
  };
  const loadMoreAiRuns = async () => {
    if (aiRunsLoading || aiRuns.length >= aiRunsTotal) return;
    setAiRunsLoading(true);
    try {
      const runs = await api(`/photo-picker/api/projects/${id}/ai-runs?limit=20&offset=${aiRuns.length}`);
      setAiRuns((current) => [...current, ...runs.items ?? []]);
      setAiRunsTotal(Number(runs.total ?? aiRunsTotal));
    } catch (cause) {
      setError(String(cause));
    } finally {
      setAiRunsLoading(false);
    }
  };
  if (detail === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "loading", title: t("loading") });
  }
  const counts = detail.counts ?? {};
  const verdicts = stats?.verdicts ?? {};
  const version = detail.updatedAt ?? 0;
  const aiDisabled = detail.ai?.hasImageModel === false;
  const percent = progress?.total ? Math.min(100, Math.round((progress.done ?? 0) / progress.total * 100)) : 0;
  const stages = ["scan", "preprocess", "grid", "rank", "score"];
  const stageStatus = {};
  for (const checkpoint of checkpoints) stageStatus[checkpoint.stage] = checkpoint.status;
  const activeStage = detail.running === "pipeline" ? progress?.stage : detail.running;
  const runningLabel = detail.running === null ? null : detail.running === "pipeline" ? t("autoRun") : stageLabel(t, detail.running);
  const spent = Number(detail.cost?.spentCny ?? 0);
  const budget = Number(detail.cost?.budgetCny ?? 0);
  const statItems = [
    { key: "scored", label: t("stateScored"), value: String(counts.scored ?? 0) },
    { key: "keep", label: verdictLabel(t, "keep"), value: String(verdicts.keep ?? 0) },
    { key: "maybe", label: verdictLabel(t, "maybe"), value: String(verdicts.maybe ?? 0) },
    { key: "reject", label: verdictLabel(t, "reject"), value: String(verdicts.reject ?? 0) },
    { key: "spent", label: t("spent"), value: `\xA5${spent.toFixed(2)}`, hint: `/ \xA5${budget}` }
  ];
  let pipelineNotice = null;
  if (pipelineEvent !== null && pipelineEvent.stage === "pipeline") {
    if (pipelineEvent.error !== void 0) {
      pipelineNotice = {
        kind: "failed",
        text: t("autoFailedToast").replace("{error}", String(pipelineEvent.error))
      };
    } else if (pipelineEvent.result !== void 0) {
      const completed = (pipelineEvent.result.completed ?? []).map((stage) => stageLabel(t, stage)).join(" \u2192 ");
      if (pipelineEvent.result.reason === "paused") {
        pipelineNotice = {
          kind: "paused",
          text: t("autoPausedToast").replace("{stages}", completed || "\u2014").replace("{next}", pipelineEvent.result.stoppedAt !== null && pipelineEvent.result.stoppedAt !== void 0 ? stageLabel(t, pipelineEvent.result.stoppedAt) : "\u2014")
        };
      } else {
        pipelineNotice = { kind: "done", text: t("autoDoneToast").replace("{stages}", completed) };
      }
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `pp-detail${focusMode ? " pp-detail-focused" : ""}`, children: [
    focusMode ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-focus-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BackButton, { label: t("back"), onClick: onBack }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { className: "pp-focus-name", children: detail.name }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-pill", children: statusLabel(t, detail.status) }),
      runningLabel !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-pill", "data-tone": "live", children: [
        t("running"),
        " \xB7 ",
        runningLabel
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-muted", children: [
        t("spent"),
        " \xA5",
        spent.toFixed(2)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", onClick: () => setExporting(true), children: t("export") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", onClick: () => setSettingsOpen(true), children: t("settings") })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-page-nav", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BackButton, { label: t("back"), onClick: onBack }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Card, { className: "pp-summary", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-summary-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { className: "pp-project-title", children: detail.name }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-pill", children: statusLabel(t, detail.status) }),
          detail.sourceKind !== "local" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-chip", children: detail.sourceOnline === false ? t("networkOffline") : t("smbConnected") }),
          runningLabel !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-pill", "data-tone": "live", children: [
            t("running"),
            " \xB7 ",
            runningLabel
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-path pp-summary-path", title: detail.sourcePath, children: detail.sourcePath })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-stats", children: statItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-stat-value", children: item.value }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-stat-label", children: [
            item.label,
            item.hint !== void 0 ? ` ${item.hint}` : ""
          ] })
        ] }, item.key)) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(ActionBar, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", disabled: detail.running !== null, onClick: runAll, children: t("autoRun") }),
          detail.running !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => run(detail.running, "pause"), children: t("pause") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { position: "relative" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Button, { onClick: () => setSingleStepsOpen((open) => !open), children: [
              t("singleStep"),
              " ",
              singleStepsOpen ? "\u25B4" : "\u25BE"
            ] }),
            singleStepsOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-menu", children: stages.map((stage) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              Button,
              {
                disabled: aiDisabled && ["grid", "rank", "score"].includes(stage),
                onClick: () => {
                  setSingleStepsOpen(false);
                  run(stage);
                },
                children: stage === "scan" ? t("scan") : stage === "preprocess" ? t("preprocess") : stageLabel(t, stage)
              },
              stage
            )) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => setExporting(true), children: t("export") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => setSettingsOpen(true), children: t("settings") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-steps", children: stages.map((stage) => {
          const status = stage === activeStage ? "running" : stageStatus[stage] ?? "pending";
          return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-step", title: runStatusLabel(t, status), children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-dot", "data-status": status }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: stageLabel(t, stage) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: runStatusLabel(t, status) })
          ] }, stage);
        }) }),
        detail.running !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-progress", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-muted", children: [
            activeStage !== void 0 && activeStage !== null ? stageLabel(t, activeStage) : t("running"),
            progress?.phase !== void 0 ? ` \xB7 ${phaseLabel(t, progress.phase)}` : "",
            " ",
            progress?.done ?? 0,
            "/",
            progress?.total ?? "?",
            typeof progress?.etaMs === "number" && progress.etaMs > 0 && progress?.done < progress?.total ? ` \xB7 ${t("etaLabel")} ${formatDurationShort(t, progress.etaMs)}` : "",
            progress?.costCny !== void 0 ? ` \xB7 \xA5${Number(progress.costCny).toFixed(4)}` : ""
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-progress-track", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-progress-fill", style: { width: `${percent}%` } }) })
        ] }),
        pipelineEvent !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: pipelineEvent.error !== void 0 ? `${t("pipelineFailed")}: ${pipelineEvent.error}` : pipelineEvent.stage === "pipeline" && pipelineEvent.result !== void 0 ? `${pipelineEvent.result.reason === "paused" ? t("pipelinePaused") : t("pipelineDone")}: ${(pipelineEvent.result.completed ?? []).map((stage) => stageLabel(t, stage)).join(" \u2192 ")}${pipelineEvent.result.stoppedAt !== null && pipelineEvent.result.stoppedAt !== void 0 ? ` \xB7 ${t("nextStage")} ${stageLabel(t, pipelineEvent.result.stoppedAt)}` : ""}` : `${t("autoRun")}: ${stageLabel(t, pipelineEvent.stage)} \xB7 ${phaseLabel(t, pipelineEvent.phase)}` }),
        aiDisabled && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-callout", children: t("aiDisabled") })
      ] })
    ] }),
    exporting && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      ExportDialog,
      {
        t,
        projectId: id,
        onClose: () => setExporting(false),
        onDone: (result) => {
          setExporting(false);
          setExportNotice(t("exportDoneToast").replace("{count}", String(result.total ?? 0)));
        }
      }
    ),
    settingsOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      SettingsDrawer,
      {
        t,
        detail: { ...detail, id },
        onClose: () => setSettingsOpen(false),
        onSaved: refresh,
        onRunStage: (stage) => run(stage)
      }
    ),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error }),
    (checkpoints.length > 0 || aiRuns.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: "pp-card pp-history pp-run-history", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("summary", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("history") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-history-subtitle", children: t("runHistorySubtitle") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-history-body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-run-toolbar", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-run-tabs", role: "tablist", "aria-label": t("history"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              type: "button",
              id: "run-tab-checkpoints",
              role: "tab",
              "aria-selected": runTab === "checkpoints",
              "aria-controls": "run-panel-checkpoints",
              className: runTab === "checkpoints" ? "active" : "",
              onClick: () => setRunTab("checkpoints"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("runTabCheckpoints") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-run-tab-count", children: checkpoints.length })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              type: "button",
              id: "run-tab-ai",
              role: "tab",
              "aria-selected": runTab === "ai",
              "aria-controls": "run-panel-ai",
              className: runTab === "ai" ? "active" : "",
              onClick: () => setRunTab("ai"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("runTabAi") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-run-tab-count", children: aiRunsTotal })
              ]
            }
          )
        ] }) }),
        runTab === "checkpoints" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { id: "run-panel-checkpoints", role: "tabpanel", "aria-labelledby": "run-tab-checkpoints", className: "pp-run-list", children: checkpoints.length > 0 ? checkpoints.map((checkpoint) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          RunHistoryRow,
          {
            t,
            stage: stageLabel(t, checkpoint.stage),
            status: checkpoint.status,
            costCny: checkpoint.costCny,
            meta: summarizeStats(t, checkpoint.stats),
            children: [
              checkpoint.stage === "preprocess" && Number(checkpoint.stats?.errors ?? 0) > 0 && detail.running === null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-run-load-more", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", onClick: () => {
                void run("preprocess");
              }, children: t("retryFailedPhotos") }) }),
              (checkpoint.sampleIds ?? []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: "pp-run-samples", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("summary", { children: [
                  t("samples"),
                  " \xB7 ",
                  checkpoint.sampleIds.length
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: checkpoint.sampleIds.map((pid) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "img",
                  {
                    src: `/photo-picker/media/thumb/${id}/${pid}?v=${version}`,
                    alt: pid,
                    loading: "lazy"
                  },
                  pid
                )) })
              ] })
            ]
          },
          checkpoint.stage
        )) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-run-empty", children: t("runHistoryEmpty") }) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { id: "run-panel-ai", role: "tabpanel", "aria-labelledby": "run-tab-ai", className: "pp-run-list", children: aiRuns.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          aiRuns.map((run2) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            RunHistoryRow,
            {
              t,
              stage: stageLabel(t, run2.stage),
              status: run2.status,
              costCny: run2.costCny,
              meta: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: run2.modelId ?? t("aiRunsLegacy") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: run2.startedAt ? new Date(run2.startedAt).toLocaleString() : "\u2014" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                  t("aiRunTokens"),
                  " ",
                  run2.tokensIn ?? 0,
                  " / ",
                  run2.tokensOut ?? 0
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                  t("aiRunCalls"),
                  " ",
                  run2.callCount ?? 0
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                  t("aiRunDuration"),
                  " ",
                  run2.durationMs === null || run2.durationMs === void 0 ? "\u2014" : `${Math.round(run2.durationMs / 1e3)}${t("secondsShort")}`
                ] }),
                run2.errorCode !== null && run2.errorCode !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-run-error", children: run2.errorCode }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: summarizeStats(t, run2.stats) })
              ] })
            },
            run2.id
          )),
          aiRuns.length < aiRunsTotal && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-run-load-more", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", disabled: aiRunsLoading, onClick: () => {
            void loadMoreAiRuns();
          }, children: aiRunsLoading ? t("loading") : t("loadMore") }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-run-empty", children: t("aiRunsEmpty") }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ReviewSection, { t, projectId: id, version, onChanged: refresh, onFocusChange: setFocusMode }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CalibrationSection, { t, projectId: id, onApplied: refresh }),
    pipelineNotice !== null && !noticeDismissed && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toast", "data-kind": pipelineNotice.kind, "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 }, children: pipelineNotice.text }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "ghost", onClick: () => setNoticeDismissed(true), children: t("close") })
    ] }),
    exportNotice !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toast", "data-kind": "done", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 }, children: exportNotice }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "ghost", onClick: () => setExportNotice(null), children: t("close") })
    ] })
  ] });
}
var GLOBAL_LAYOUT_PROJECT = "project";
var GLOBAL_LAYOUT_FLAT = "flat";
function GlobalExportDialog({ t, filters, selectedItems, onClose, onDone }) {
  const [dest, setDest] = (0, import_react.useState)("");
  const [buckets, setBuckets] = (0, import_react.useState)(["keep", "maybe"]);
  const [layout, setLayout] = (0, import_react.useState)("project");
  const [mode, setMode] = (0, import_react.useState)("hardlink");
  const [applyEdits, setApplyEdits] = (0, import_react.useState)(false);
  const [preview, setPreview] = (0, import_react.useState)(null);
  const [result, setResult] = (0, import_react.useState)(null);
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [running, setRunning] = (0, import_react.useState)(false);
  const [choosing, setChoosing] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  const progress = useVirtualExportProgress(running, preview);
  const selected = Array.isArray(selectedItems) ? selectedItems : [];
  const choose = async () => {
    if (choosing) return;
    setChoosing(true);
    try {
      const picked = await api("/photo-picker/api/fs/choose", { method: "POST" });
      setDest(picked.path);
    } catch (cause) {
      setError(String(cause));
    } finally {
      setChoosing(false);
    }
  };
  const request = (action) => {
    const body = {
      dest,
      buckets,
      layout,
      mode: applyEdits ? "copy" : mode,
      edit: applyEdits ? "recipe" : "none"
    };
    if (selected.length > 0) {
      body.items = selected.map((item) => ({ projectId: item.projectId, photoId: item.id }));
    } else {
      body.projectIds = filters.projectIds;
      body.scenes = filters.scenes;
      body.verdicts = filters.verdicts;
    }
    return api(`/photo-picker/api/photos/export/${action}`, {
      method: "POST",
      body: JSON.stringify(body)
    });
  };
  const execute = async (action) => {
    if (busy) return;
    setBusy(true);
    if (action === "run") setRunning(true);
    setError(null);
    try {
      const data = await request(action);
      if (action === "preview") setPreview(data);
      else {
        setResult(data);
        setPreview(null);
        onDone?.(data);
      }
    } catch (cause) {
      setError(String(cause));
    } finally {
      setBusy(false);
      setRunning(false);
    }
  };
  const counts = preview?.counts ?? result?.counts ?? {};
  const scope = selected.length > 0 ? t("exportScopeSelected").replace("{n}", String(selected.length)) : t("exportScopeFiltered");
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ModalShell, { title: t("globalExportTitle"), closeLabel: t("close"), onClose, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-form", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-callout", children: scope }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("exportDest") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { alignItems: "stretch" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            value: dest,
            onChange: (event) => setDest(event.target.value),
            placeholder: t("destPlaceholder"),
            className: "pp-input",
            style: { flex: 1 }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: choosing, onClick: choose, children: choosing ? t("choosingFolder") : t("exportChoose") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-export-fields", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-export-label", children: t("exportBuckets") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-option-group", children: ["keep", "maybe", "reject"].map((bucket) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            type: "checkbox",
            disabled: selected.length > 0,
            checked: buckets.includes(bucket),
            onChange: () => setBuckets((current) => current.includes(bucket) ? current.filter((item) => item !== bucket) : [...current, bucket])
          }
        ),
        verdictLabel(t, bucket)
      ] }, bucket)) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-export-label", children: t("exportLayout") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-option-group", role: "radiogroup", "aria-label": t("exportLayout"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "radio", name: "global-export-layout", value: "project", checked: layout === "project", onChange: () => setLayout(GLOBAL_LAYOUT_PROJECT) }),
          t("exportLayoutProject")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "radio", name: "global-export-layout", value: "flat", checked: layout === "flat", onChange: () => setLayout(GLOBAL_LAYOUT_FLAT) }),
          t("exportLayoutFlat")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-export-label", children: t("exportMode") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-option-group", role: "radiogroup", "aria-label": t("exportMode"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "radio", name: "global-export-mode", value: "hardlink", checked: mode === "hardlink", onChange: () => setMode("hardlink") }),
          t("exportHardlink")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "radio", name: "global-export-mode", value: "copy", checked: mode === "copy", onChange: () => setMode("copy") }),
          t("exportCopy")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-export-label", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-option-group pp-option-group-span", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-option", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: applyEdits, onChange: (event) => {
          setApplyEdits(event.target.checked);
          setPreview(null);
        } }),
        t("applyEdits")
      ] }) })
    ] }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error }),
    preview !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-export-summary", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { flexWrap: "wrap" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
          t("exportPreview"),
          " ",
          preview.total ?? 0
        ] }),
        Object.entries(counts).map(([bucket, count]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
          verdictLabel(t, bucket),
          " ",
          String(count)
        ] }, bucket)),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-muted", children: [
          t("exportSkipped"),
          " ",
          preview.skippedExisting ?? 0
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-muted", children: [
          t("exportConflict"),
          " ",
          preview.conflictCount ?? 0
        ] }),
        preview.editedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-muted", children: [
          t("applyEdits"),
          " ",
          preview.editedCount
        ] })
      ] }),
      Object.keys(preview.byProject ?? {}).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-export-projects", children: Object.values(preview.byProject ?? {}).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
        entry.projectName,
        " ",
        entry.total
      ] }, entry.projectId)) })
    ] }),
    result !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-callout", children: [
      t("exportResult"),
      " ",
      result.total ?? 0,
      " \xB7 ",
      t("manifest"),
      " ",
      result.manifestPath
    ] }),
    running && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ExportProgress, { t, progress }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: busy || dest.trim() === "", onClick: () => {
        void execute("preview");
      }, children: busy ? t("loading") : t("exportPreview") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", disabled: busy || dest.trim() === "", onClick: () => {
        void execute("run");
      }, children: t("exportRun") })
    ] })
  ] }) });
}
function GlobalPhotoWall({ t, projects }) {
  const [projectIds, setProjectIds] = (0, import_react.useState)([]);
  const [scenes, setScenes] = (0, import_react.useState)([]);
  const [verdicts, setVerdicts] = (0, import_react.useState)([]);
  const [sort, setSort] = (0, import_react.useState)("score");
  const [items, setItems] = (0, import_react.useState)([]);
  const [total, setTotal] = (0, import_react.useState)(0);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [loadingMore, setLoadingMore] = (0, import_react.useState)(false);
  const [warnings, setWarnings] = (0, import_react.useState)([]);
  const [error, setError] = (0, import_react.useState)(null);
  const [selected, setSelected] = (0, import_react.useState)([]);
  const [active, setActive] = (0, import_react.useState)(null);
  const [exporting, setExporting] = (0, import_react.useState)(false);
  const [exportNotice, setExportNotice] = (0, import_react.useState)(null);
  const [extractingStyle, setExtractingStyle] = (0, import_react.useState)(false);
  const [styleNotice, setStyleNotice] = (0, import_react.useState)(null);
  const requestRef = (0, import_react.useRef)(0);
  const filterKey = JSON.stringify({ projectIds, scenes, verdicts, sort });
  const fetchPage = async (offset) => {
    const params = new URLSearchParams({ limit: "120", offset: String(offset), sort });
    if (projectIds.length > 0) params.set("projects", projectIds.join(","));
    if (scenes.length > 0) params.set("scenes", scenes.join(","));
    if (verdicts.length > 0) params.set("verdicts", verdicts.join(","));
    if (verdicts.includes("reject")) params.set("includeAiRejected", "1");
    return api(`/photo-picker/api/photos?${params.toString()}`);
  };
  const load = async (offset, append) => {
    const generation = ++requestRef.current;
    if (append) setLoadingMore(true);
    else {
      setLoading(true);
      setSelected([]);
      setActive(null);
    }
    try {
      const data = await fetchPage(offset);
      if (generation !== requestRef.current) return;
      setItems((current) => {
        const next = append ? [...current, ...data.items ?? []] : data.items ?? [];
        const seen = /* @__PURE__ */ new Set();
        return next.filter((item) => {
          const key = `${item.projectId}:${item.id}`;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      });
      setTotal(Number(data.total ?? 0));
      setWarnings(Array.isArray(data.warnings) ? data.warnings : []);
      setError(null);
    } catch (cause) {
      if (generation === requestRef.current) setError(String(cause));
    } finally {
      if (generation === requestRef.current) {
        setLoading(false);
        setLoadingMore(false);
      }
    }
  };
  (0, import_react.useEffect)(() => {
    void load(0, false);
  }, [filterKey]);
  const keyOf = (item) => `${item.projectId}:${item.id}`;
  const selectedItems = items.filter((item) => selected.includes(keyOf(item)));
  const toggleSelected = (item) => {
    const key = keyOf(item);
    setSelected((current) => current.includes(key) ? current.filter((value) => value !== key) : [...current, key]);
  };
  const toggleProject = (id) => setProjectIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  const toggleScene = (id) => setScenes((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  const toggleVerdict = (id) => setVerdicts((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  const projectSummary = projectIds.length === 0 ? t("allProjects") : t("selectedProjects").replace("{n}", String(projectIds.length));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "pp-global-wall", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-global-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toolbar-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-section-title", children: t("allPhotosTab") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: "pp-project-picker", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("summary", { children: projectSummary }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-project-picker-menu", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-project-picker-all", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: projectIds.length === 0, onChange: () => setProjectIds([]) }),
              t("allProjects")
            ] }),
            (projects ?? []).map((project) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { title: project.name, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: projectIds.includes(project.id), onChange: () => toggleProject(project.id) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-project-option", children: project.name })
            ] }, project.id))
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "pp-toolbar-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("sortLabel") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: "pp-select pp-select-sm", value: sort, onChange: (event) => setSort(event.target.value), children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "score", children: t("sortScore") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "score_asc", children: t("sortScoreAsc") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "taken_at", children: t("sortTaken") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "project", children: t("sortProject") })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-muted", children: [
          total,
          " ",
          t("photos")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toolbar-group pp-toolbar-end", children: [
        selected.length >= 1 && selected.length <= 5 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => setExtractingStyle(true), children: t("styleExtractAction") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { disabled: total === 0, onClick: () => setExporting(true), children: selected.length > 0 ? t("exportSelected").replace("{n}", String(selected.length)) : t("exportFiltered") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-filter-chips", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-filter-label", children: t("sceneFilter") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: `pp-filter-chip${scenes.length === 0 ? " active" : ""}`, onClick: () => setScenes([]), children: t("filterAll") }),
      Object.keys(SCENE_KEYS).map((scene) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: `pp-filter-chip${scenes.includes(scene) ? " active" : ""}`,
          onClick: () => toggleScene(scene),
          children: sceneLabel(t, scene)
        },
        scene
      ))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-filter-chips", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-filter-label", children: t("verdictLabel") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: `pp-filter-chip${verdicts.length === 0 ? " active" : ""}`, onClick: () => setVerdicts([]), children: t("filterAll") }),
      ["keep", "maybe", "reject"].map((verdict) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: `pp-filter-chip${verdicts.includes(verdict) ? " active" : ""}`,
          onClick: () => toggleVerdict(verdict),
          children: verdictLabel(t, verdict)
        },
        verdict
      ))
    ] }),
    warnings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-callout", children: warnings.map((warning) => `${warning.projectId}: ${warning.message}`).join(" \xB7 ") }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-error", children: [
      error,
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", onClick: () => {
        void load(0, false);
      }, children: t("retry") })
    ] }),
    loading && items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "loading", title: t("loading") }) : items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "empty", title: t("globalWallEmpty"), action: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { onClick: () => {
      setProjectIds([]);
      setScenes([]);
      setVerdicts([]);
    }, children: t("clearFilters") }) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-global-grid", children: items.map((item) => {
        const key = keyOf(item);
        const sceneText = (item.scenes ?? []).map((scene) => sceneLabel(t, scene)).join(" \xB7 ");
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-tile-wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              type: "button",
              className: `pp-tile${selected.includes(key) ? " selected" : ""}`,
              title: `${item.projectName} \xB7 ${item.relPath}`,
              onClick: () => setActive(item),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: `${item.thumbUrl}?v=${item.projectUpdatedAt ?? 0}`, alt: item.relPath, loading: "lazy" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-tile-bar", style: { background: VERDICT_COLORS[item.verdict] ?? "var(--dsw-alias-border-l2)" } }),
                item.score !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-tile-score", children: Number(item.score).toFixed(1) }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-global-project", children: item.projectName }),
                sceneText !== "" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-tile-scenes", children: sceneText })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              className: "pp-check",
              type: "checkbox",
              checked: selected.includes(key),
              onChange: () => toggleSelected(item),
              "aria-label": `${item.projectName} ${item.relPath}`
            }
          )
        ] }, key);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-muted", children: selected.length > 0 ? `${t("selectedCount")} ${selected.length}` : "" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", children: [
          selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "ghost", onClick: () => setSelected([]), children: t("clearSelection") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "ghost", onClick: () => setSelected(items.map(keyOf)), children: t("selectLoaded") }),
          items.length < total && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", disabled: loadingMore, onClick: () => {
            void load(items.length, true);
          }, children: loadingMore ? t("loading") : t("loadMore") })
        ] })
      ] })
    ] }),
    active !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ModalShell, { title: active.projectName, closeLabel: t("close"), onClose: () => setActive(null), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-global-lightbox", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: `${active.previewUrl}?v=${active.projectUpdatedAt ?? 0}`, alt: active.relPath }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-muted", children: active.relPath }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-row", style: { flexWrap: "wrap" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-chip", children: active.projectName }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-pill", children: verdictLabel(t, active.verdict) }),
        active.score !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
          t("scoreLabel"),
          " ",
          Number(active.score).toFixed(1)
        ] }),
        (active.scenes ?? []).map((scene) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-chip", children: sceneLabel(t, scene) }, scene))
      ] })
    ] }) }),
    exporting && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      GlobalExportDialog,
      {
        t,
        filters: { projectIds, scenes, verdicts },
        selectedItems,
        onClose: () => setExporting(false),
        onDone: (result) => {
          setExporting(false);
          setExportNotice(t("exportDoneToast").replace("{count}", String(result.total ?? 0)));
        }
      }
    ),
    extractingStyle && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      StyleExtractDialog,
      {
        t,
        items: selectedItems,
        onClose: () => setExtractingStyle(false),
        onDone: (result) => {
          setExtractingStyle(false);
          const warning = result?.warning !== null && result?.warning !== void 0 ? ` \xB7 ${result.warning}` : "";
          setStyleNotice(`${t("styleExtracted").replace("{name}", String(result?.preset?.name ?? ""))}${warning}`);
        }
      }
    ),
    exportNotice !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toast", "data-kind": "done", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 }, children: exportNotice }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "ghost", onClick: () => setExportNotice(null), children: t("close") })
    ] }),
    styleNotice !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-toast", "data-kind": "done", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 }, children: styleNotice }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "ghost", onClick: () => setStyleNotice(null), children: t("close") })
    ] })
  ] });
}
function Workbench({ t }) {
  (0, import_react.useSyncExternalStore)(subscribeLanguage, getLanguage);
  const [projects, setProjects] = (0, import_react.useState)(null);
  const [selected, setSelected] = (0, import_react.useState)(null);
  const [view, setView] = (0, import_react.useState)("projects");
  const [creating, setCreating] = (0, import_react.useState)(false);
  const [deleting, setDeleting] = (0, import_react.useState)(null);
  const [error, setError] = (0, import_react.useState)(null);
  const pageRef = (0, import_react.useRef)(null);
  const projectListScrollRef = (0, import_react.useRef)(0);
  const restoreProjectListScrollRef = (0, import_react.useRef)(false);
  const rememberProjectListScroll = () => {
    if (view !== "projects" || selected !== null || creating) return;
    projectListScrollRef.current = pageRef.current?.scrollTop ?? 0;
  };
  const openProject = (id) => {
    rememberProjectListScroll();
    setSelected(id);
  };
  const backToProjects = () => {
    restoreProjectListScrollRef.current = true;
    setSelected(null);
  };
  const switchToProjects = () => {
    rememberProjectListScroll();
    restoreProjectListScrollRef.current = true;
    setView("projects");
    setSelected(null);
    setCreating(false);
  };
  const switchToGlobal = () => {
    rememberProjectListScroll();
    setView("global");
    setSelected(null);
    setCreating(false);
  };
  (0, import_react.useLayoutEffect)(() => {
    if (!restoreProjectListScrollRef.current) return;
    if (selected !== null || view !== "projects" || creating) return;
    const page = pageRef.current;
    if (page === null) return;
    page.scrollTop = projectListScrollRef.current;
    restoreProjectListScrollRef.current = false;
  }, [selected, view, creating, projects]);
  const reload = async () => {
    try {
      setProjects(await api("/photo-picker/api/projects"));
      setError(null);
    } catch (cause) {
      setProjects([]);
      setError(String(cause));
    }
  };
  (0, import_react.useEffect)(() => {
    reload();
  }, []);
  const deleteProject = async (project) => {
    if (!window.confirm(t("deleteProjectConfirm").replace("{name}", project.name))) return;
    setDeleting(project.id);
    setError(null);
    try {
      await api(`/photo-picker/api/projects/${project.id}`, { method: "DELETE" });
      await reload();
    } catch (cause) {
      setError(String(cause));
    } finally {
      setDeleting(null);
    }
  };
  const list = projects ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-page", ref: pageRef, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-shell", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "pp-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-title-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "8.4", stroke: "currentColor", strokeWidth: "1.6" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 3.9 16.15 8.3l-1.55 5.25h-5.2L7.85 8.3 12 3.9Z", stroke: "currentColor", strokeWidth: "1.4", strokeLinejoin: "round" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "2.6", stroke: "currentColor", strokeWidth: "1.4" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "pp-title", children: t("title") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "pp-subtitle", children: t("subtitle") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-header-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "pp-lang",
            title: t("language"),
            onClick: () => setLanguage(getLanguage() === "zh" ? "en" : "zh"),
            children: getLanguage() === "zh" ? "EN" : "\u4E2D"
          }
        ),
        view === "projects" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", onClick: () => {
          rememberProjectListScroll();
          setCreating(true);
          setSelected(null);
        }, children: t("newProject") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-view-tabs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: view === "projects" && selected === null ? "active" : "", onClick: switchToProjects, children: t("projectsTab") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: view === "global" ? "active" : "", onClick: switchToGlobal, children: t("allPhotosTab") })
    ] }),
    error !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "error", title: t("errorTitle"), message: error }),
    selected !== null ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ProjectDetail, { t, id: selected, onBack: backToProjects }) : view === "global" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GlobalPhotoWall, { t, projects: list }) : creating ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      CreateForm,
      {
        t,
        onCreated: (id) => {
          setCreating(false);
          setSelected(id);
          void reload();
        },
        onCancel: () => {
          restoreProjectListScrollRef.current = true;
          setCreating(false);
        }
      }
    ) : projects === null ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StateCard, { kind: "loading", title: t("loading") }) : list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      StateCard,
      {
        kind: "empty",
        title: t("empty"),
        message: t("subtitle"),
        action: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "primary", onClick: () => setCreating(true), children: t("newProject") })
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pp-projects", children: list.map((project) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pp-project-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: "pp-project",
          onClick: () => openProject(project.id),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-project-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { className: "pp-project-name", children: project.name }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-pill", children: statusLabel(t, project.status) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-chevron", children: "\u2192" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pp-project-path", title: project.sourcePath, children: project.sourcePath }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-project-meta", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
                Object.values(project.counts ?? {}).reduce((sum, n) => sum + Number(n ?? 0), 0),
                " ",
                t("photos")
              ] }),
              Object.entries(project.counts ?? {}).map(([state, n]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-chip", children: [
                stateLabel(t, state),
                " ",
                String(n)
              ] }, state)),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pp-project-spent", children: [
                t("spent"),
                " \xA5",
                Number(project.cost?.spentCny ?? 0).toFixed(4)
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "pp-project-delete",
          "aria-label": t("deleteProject"),
          title: t("deleteProject"),
          disabled: deleting === project.id,
          onClick: () => {
            void deleteProject(project);
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: "15", height: "15", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.6 8.2a1 1 0 0 0 1 .8h3.8a1 1 0 0 0 1-.8l.6-8.2M6.5 7v4M9.5 7v4", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round" }) })
        }
      )
    ] }, project.id)) })
  ] }) });
}
function PhotoPickerIcon({ size }) {
  const edge = size ?? 16;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { width: edge, height: edge, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", style: { display: "block" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "8.4", stroke: "currentColor", strokeWidth: "1.6" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 3.9 16.15 8.3l-1.55 5.25h-5.2L7.85 8.3 12 3.9Z", stroke: "currentColor", strokeWidth: "1.4", strokeLinejoin: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "2.6", stroke: "currentColor", strokeWidth: "1.4" })
  ] });
}
var inject = ["slots", "locale"];
function apply(ctx) {
  installStyles();
  const t = (key) => translate(getLanguage(), key);
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "photo-picker.locale");
  ctx.slots.inject("main", () => ctx.slots.register(
    { name: "main", key: PANEL_ID },
    () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Workbench, { t })
  ));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register(
    { name: "sidebar.panellist", id: PANEL_ID, order: 20, label: () => t("title") },
    PhotoPickerIcon
  ));
}

    return module.exports;
  },
});
