// discord_app/modules/conjure/preview/ConjureBuilderPreviewStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import EmbeddedActivityOrientationLockState from "../../../../discord_common/js/shared/shared-constants/EmbeddedActivityOrientationLockState.tsx";
import FramesStore from "../../frames/FramesStore.tsx";

require = fn;
const isLaunched = fn(5507).isLaunched;
let c4 = null;
let c5 = null;
let c6 = false;
let closure_7 = false;
const Store = initializeDefault.Store;
class ConjureBuilderPreviewStore extends Store {}
const prototype = ConjureBuilderPreviewStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(FramesStore);
};
prototype["getBuilderPreviewApplicationId"] = function getBuilderPreviewApplicationId() {
  return c4;
};
prototype["getPhoneLensApplicationId"] = function getPhoneLensApplicationId() {
  return c5;
};
prototype["getLastBuilderPreviewApplicationId"] = function getLastBuilderPreviewApplicationId() {
  return c5;
};
prototype["isBuilderPreviewMobile"] = function isBuilderPreviewMobile() {
  return c6;
};
prototype["isBuilderPreviewLandscape"] = function isBuilderPreviewLandscape() {
  return closure_7;
};
const conjureBuilderPreviewStore = new ConjureBuilderPreviewStore(DispatcherDefault, {
  LOGOUT: function handleLogout() {
    if (null == c4) {
      if (null == c5) {
        if (!c6) {
          if (!closure_7) {
            return false;
          }
        }
      }
    }
    c4 = null;
    c5 = null;
    c6 = false;
    closure_7 = false;
  },
  CONJURE_BUILDER_PREVIEW_APPLICATION_SET: function handleBuilderPreviewApplicationSet(applicationId) {
    applicationId = applicationId.applicationId;
    if (applicationId === applicationId) {
      return false;
    } else {
      let tmp2 = null != applicationId;
      if (tmp2) {
        tmp2 = applicationId !== applicationId;
      }
      if (tmp2) {
        let someResult = null != applicationId;
        if (someResult) {
          const allFrames = FramesStore.getAllFrames();
          someResult = allFrames.some((applicationId) => {
            let tmp = applicationId.applicationId === closure_0;
            if (tmp) {
              tmp = isLaunched(applicationId);
            }
            if (tmp) {
              tmp =
                applicationId.data.orientationLock ===
                EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.LANDSCAPE;
            }
            return tmp;
          });
        }
        closure_7 = someResult;
      }
    }
  },
  CONJURE_BUILDER_PREVIEW_MOBILE_SET: function handleBuilderPreviewMobileSet(enabled) {
    enabled = enabled.enabled;
    if (enabled === enabled) {
      return false;
    } else {
      closure_0 = c5;
      let someResult = null != c5;
      if (someResult) {
        const allFrames = FramesStore.getAllFrames();
        someResult = allFrames.some((applicationId) => {
          let tmp = applicationId.applicationId === closure_0;
          if (tmp) {
            tmp = isLaunched(applicationId);
          }
          if (tmp) {
            tmp =
              applicationId.data.orientationLock ===
              EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.LANDSCAPE;
          }
          return tmp;
        });
      }
      closure_7 = someResult;
    }
  },
  CONJURE_BUILDER_PREVIEW_LANDSCAPE_SET: function handleBuilderPreviewLandscapeSet(landscape) {
    landscape = landscape.landscape;
    if (closure_7 === landscape) {
      return false;
    } else {
      closure_7 = landscape;
    }
  },
  FRAME_SET_ORIENTATION_LOCK_STATE: function handleFrameSetOrientationLockState(lockState) {
    lockState = lockState.lockState;
    if (lockState !== EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.LANDSCAPE) {
      if (lockState !== EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.PORTRAIT) {
        return false;
      }
    }
    const frame = FramesStore.getFrame(lockState.frameId);
    if (null != frame) {
      if (frame.applicationId === c5) {
        const tmp5 = lockState === EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.LANDSCAPE;
        if (closure_7 === tmp5) {
          return false;
        } else {
          closure_7 = tmp5;
        }
      }
    }
    return false;
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjureBuilderPreviewStore.tsx");

export default conjureBuilderPreviewStore;
