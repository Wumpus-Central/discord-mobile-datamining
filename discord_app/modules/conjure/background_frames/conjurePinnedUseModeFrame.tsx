// discord_app/modules/conjure/background_frames/conjurePinnedUseModeFrame.tsx
import isConjureApplicationDefault from "../shared/isConjureApplication.tsx";
import conjurePreviewSurface from "../preview/conjurePreviewSurface.tsx";
import conjureAgentNeedsPreview from "../preview/conjureAgentNeedsPreview.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureBuilderPreviewStore from "../preview/ConjureBuilderPreviewStore.tsx";

require = fn;
function emit() {
  closure_7 = closure_7 + 1;
  for (const item10008 of set) {
    let item10008Result = item10008();
    continue;
  }
}
function subscribe(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
const map = new Map();
const set = new Set();
let closure_7 = 0;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/conjurePinnedUseModeFrame.tsx");

export function useConjurePinnedUseModeVersion() {
  return noop.useSyncExternalStore(subscribe, () => closure_1_7);
}
export function setConjurePinnedUseModeFrame(arg0, frameId) {
  value = map.get(arg0);
  frameId = undefined;
  if (value != null) {
    frameId = value.frameId;
  }
  if (!tmp3) {
    const result = map.set(arg0, frameId);
    emit();
  }
  tmp3 = frameId === frameId.frameId && value.projectId === frameId.projectId;
}
export function clearConjurePinnedUseModeFrame(arg0) {
  if (map.delete(arg0)) {
    emit();
  }
}
export function getConjurePinnedUseModeProjectId(surface) {
  if (obj.isConjurePreviewSurface(surface.surface)) {
    value = map.get(surface.applicationId);
    let frameId;
    if (value != null) {
      frameId = value.frameId;
    }
    let projectId = null;
    if (frameId === surface.id) {
      projectId = value.projectId;
    }
    return projectId;
  } else {
    return null;
  }
  obj = conjurePreviewSurface;
}
export function isLeftPinnedUseModeFrame(surface) {
  if (obj.isConjurePreviewSurface(surface.surface)) {
    if (isConjureApplicationDefault(surface.applicationId)) {
      if (ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() !== surface.applicationId) {
        value = map.get(surface.applicationId);
        let tmp8 = null != value && value.frameId === surface.id;
        if (tmp8) {
          tmp8 = !conjureAgentNeedsPreview.conjureAgentNeedsPreview(value.projectId);
          const tmpResult = conjureAgentNeedsPreview;
        }
        return tmp8;
      }
    }
  }
  return false;
}
