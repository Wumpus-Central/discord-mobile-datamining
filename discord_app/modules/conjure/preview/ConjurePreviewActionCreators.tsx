// === Module 8070: ConjurePreviewActionCreators ===

// Module 8070 (ConjurePreviewActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import HTTPUtils from "HTTPUtils" /* 1289 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8002 */;
import leaveFrame from "leaveFrame" /* 8027 */;
import ConjurePlatformUtilsDefault from "ConjurePlatformUtils" /* 8072 */;
import conjurePausedPreviewViews from "conjurePausedPreviewViews" /* 15563 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePreviewPauseStore from "ConjurePreviewPauseStore" /* 8071 */;

require = fn;
function leaveConjureBuilderPreviewFrames(c1) {
  const project = ConjureProjectStore.getProject(c1);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  if (null != prop) {
    const conjureBuilderPreviewFrames = conjurePreviewSurface.getConjureBuilderPreviewFrames(prop);
    for (const item10009 of conjureBuilderPreviewFrames) {
      let obj = leaveFrame;
      let leaveFrameResult = obj.leaveFrame(item10009.id);
      continue;
    }
    const conjureBuilderPreviewOverlayFrame = conjurePreviewSurface.getConjureBuilderPreviewOverlayFrame(prop);
    if (null != conjureBuilderPreviewOverlayFrame) {
      leaveFrame.leaveFrame(conjureBuilderPreviewOverlayFrame.id);
      const tmp9Result = leaveFrame;
    }
  }
}
let closure_9 = async function _loadConjurePreviewDm() {
  closure_2 = tmp2;
  closure_1 = tmp5;
  const HTTP = HTTPUtils.HTTP;
  await HTTP.post({ url: Endpoints.CONJURE_PROJECT_PREVIEW_DM(closure_0), rejectWithError: true });
  const body = value.body;
  closure_129_1 = closure_130_4(body);
  closure_130_1(closure_130_2[7]).dispatch({ type: "CHANNEL_CREATE", channel: closure_129_1 });
  return closure_129_1.id;
};
let closure_4 = fn(5253).createChannelRecordFromServer;
const Endpoints = fn(1071).Endpoints;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewActionCreators.tsx");

export function reloadConjureAppFrames(applicationId, refresh) {
  ConjurePlatformUtilsDefault.reloadAppFrames(applicationId, refresh);
}
export function reloadConjureProjectFrames(projectId) {
  const project = ConjureProjectStore.getProject(projectId);
  if (null != project) {
    ConjurePlatformUtilsDefault.reloadAppFrames(project.application_id, { refresh: true });
    if (obj2.usesPreviewApp(project)) {
      let prop = project.preview_application_id;
      if (prop == null) {
        prop = null;
      }
      ConjurePlatformUtilsDefault.reloadAppFrames(prop, undefined);
      const tmp2Result = ConjurePlatformUtilsDefault;
    }
    obj2 = ConjureProjectTypes;
  }
}
export function setBuilderPreviewApplicationId(applicationId) {
  DispatcherDefault.dispatch({ type: "CONJURE_BUILDER_PREVIEW_APPLICATION_SET", applicationId });
}
export function selectConjureGameCapture(projectId, captureId) {
  DispatcherDefault.dispatch({ type: "CONJURE_GAME_CAPTURE_SELECT", projectId, captureId });
}
export function setBuilderPreviewMobile(enabled) {
  DispatcherDefault.dispatch({ type: "CONJURE_BUILDER_PREVIEW_MOBILE_SET", enabled });
}
export function setBuilderPreviewLandscape(landscape) {
  DispatcherDefault.dispatch({ type: "CONJURE_BUILDER_PREVIEW_LANDSCAPE_SET", landscape });
}
export function pauseConjurePreview(c1, id) {
  DispatcherDefault.dispatch({ type: "CONJURE_PREVIEW_PAUSED_SET", projectId: importDefault, paused: true });
  const obj2 = { type: "CONJURE_PREVIEW_PAUSED_SET", projectId: importDefault, paused: true };
  leaveFrame.leaveFrame(id);
  leaveConjureBuilderPreviewFrames(importDefault);
}
export { leaveConjureBuilderPreviewFrames };
export function resumeConjurePreview(c1) {
  if (ConjurePreviewPauseStore.isPaused(importDefault)) {
    const obj2 = { type: "CONJURE_PREVIEW_PAUSED_SET", projectId: importDefault, paused: false };
    DispatcherDefault.dispatch(obj2);
  }
}
export function wakeConjurePreview(projectId) {
  if (obj.isConjurePausedPreviewMounted(projectId)) {
    if (ConjurePreviewPauseStore.isPaused(projectId)) {
      const obj3 = { type: "CONJURE_PREVIEW_PAUSED_SET", projectId, paused: false };
      DispatcherDefault.dispatch(obj3);
    }
  }
  obj = conjurePausedPreviewViews;
}
export function loadConjurePreviewDm() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}