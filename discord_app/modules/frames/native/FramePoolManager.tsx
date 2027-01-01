// === Module 12317: FramePoolManager ===

// Module 12317 (FramePoolManager)
import leaveFrame from "leaveFrame" /* 8040 */;
import AbstractFramePoolManager2 from "AbstractFramePoolManager" /* 12318 */;
import FrameStackLevel from "FrameStackLevel" /* 12319 */;
import FramePoolActionCreators from "FramePoolActionCreators" /* 12320 */;

require = fn;
class FramePoolManager extends tmp4 {
  constructor() {
    obj = { maxBackgrounded: 1, timeoutMs: closure_0(closure_1[0]).FRAME_POOL_BACKGROUND_TIMEOUT_MS };
    tmp1 = new tmp(obj, closure_0, new.target, tmp);
    tmp1.poolNodeTag = 0;
    map = new Map();
    tmp1.loadedWebViewKeys = map;
    return tmp1;
  }
  removeFrameEntry(arg0) {
    loadedWebViewKeys = this.loadedWebViewKeys;
    deleteResult = loadedWebViewKeys.delete(global);
    removeFrameEntryResult = super.removeFrameEntry(global);
    obj = closure_0(closure_1[1]);
    result = obj.updateFramePoolVisibility(global, "unpooled");
    return;
  }
}
const prototype = FramePoolManager.prototype;
prototype["setPoolNodeTag"] = function setPoolNodeTag(poolNodeTag) {
  const self = this;
  if (this.poolNodeTag !== poolNodeTag) {
    self.poolNodeTag = poolNodeTag;
    self.emitChange();
  }
};
prototype["getPoolNodeTag"] = function getPoolNodeTag() {
  return this.poolNodeTag;
};
prototype["setWebViewLoaded"] = function setWebViewLoaded(id, iframeId) {
  const self = this;
  const loadedWebViewKeys = this.loadedWebViewKeys;
  if (loadedWebViewKeys.get(id) !== iframeId) {
    const loadedWebViewKeys2 = self.loadedWebViewKeys;
    const result = loadedWebViewKeys2.set(id, iframeId);
    self.emitChange();
  }
};
prototype["isWebViewLoaded"] = function isWebViewLoaded(frameId, frameEntry) {
  const loadedWebViewKeys = this.loadedWebViewKeys;
  return loadedWebViewKeys.get(frameId) === frameEntry;
};
prototype["place"] = function place(id, target, level) {
  this.publishVisibility(id, level);
};
prototype["onWinningTargetStateChange"] = function onWinningTargetStateChange(id, level) {
  this.publishVisibility(id, level);
};
prototype["publishVisibility"] = function publishVisibility(id, level) {
  let tmp3 = level === FrameStackLevel.FrameStackLevel.Backstage;
  if (tmp3) {
    const self = this;
    const winningTargetState = this.getWinningTargetState(id);
    let allowBackgroundAudio;
    if (winningTargetState != null) {
      allowBackgroundAudio = winningTargetState.allowBackgroundAudio;
    }
    tmp3 = true === allowBackgroundAudio;
  }
  let str = "hidden";
  if (level !== FrameStackLevel.FrameStackLevel.Backstage) {
    str = "visible";
  }
  const result = FramePoolActionCreators.updateFramePoolVisibility(id, str, tmp3);
  const tmpResult = FramePoolActionCreators;
};
prototype["unplace"] = function unplace(id) {
  const result = FramePoolActionCreators.updateFramePoolVisibility(id, "hidden");
};
function destroyFrame(id) {
  leaveFrame.leaveFrame(id);
}
prototype["destroyFrame"] = destroyFrame;
const destroyFrame1 = new destroyFrame({ maxBackgrounded: 1, timeoutMs: fn(12318).FRAME_POOL_BACKGROUND_TIMEOUT_MS }, tmp2, tmp, "destroyFrame", FramePoolManager, destroyFrame, new.target, globalThis);
destroyFrame1.poolNodeTag = 0;
let obj = { maxBackgrounded: 1, timeoutMs: fn(12318).FRAME_POOL_BACKGROUND_TIMEOUT_MS };
destroyFrame1.loadedWebViewKeys = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/frames/native/FramePoolManager.tsx");

export default destroyFrame1;