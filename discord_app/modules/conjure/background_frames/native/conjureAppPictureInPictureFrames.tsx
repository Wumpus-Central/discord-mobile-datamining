// discord_app/modules/conjure/background_frames/native/conjureAppPictureInPictureFrames.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import FramesActionCreatorsDefault from "../../../frames/FramesActionCreators.native.tsx";
import frameRunsInBackgroundDefault from "../../../frames/frameRunsInBackground.tsx";
import isConjureAppChannelFrameDefault from "../isConjureAppChannelFrame.tsx";
import closeFrameDefault from "../../../frames/closeFrame.tsx";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import FramesStore from "../../../frames/FramesStore.tsx";
import UnsyncedUserSettingsStore from "../../../user_settings/UnsyncedUserSettingsStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
function canFloat(frame) {
  let tmp3 = isConjureAppChannelFrameDefault(frame);
  if (tmp3) {
    tmp3 = frameRunsInBackgroundDefault(frame, UnsyncedUserSettingsStore);
  }
  if (tmp3) {
    const mainFrame = FramesStore.getMainFrame();
    let id;
    if (mainFrame != null) {
      id = mainFrame.id;
    }
    tmp3 = id !== frame.id;
  }
  return tmp3;
}
function isConjureAppPictureInPictureFrame(frame) {
  let tmp3 = isConjureAppChannelFrameDefault(frame);
  if (tmp3) {
    tmp3 = frameRunsInBackgroundDefault(frame, UnsyncedUserSettingsStore);
  }
  if (tmp3) {
    const mainFrame = FramesStore.getMainFrame();
    let id;
    if (mainFrame != null) {
      id = mainFrame.id;
    }
    tmp3 = id !== frame.id;
  }
  if (tmp3) {
    const tmp10 = timestampProducer(frame);
    let layoutMode;
    if (tmp10 != null) {
      layoutMode = tmp10.data.layoutMode;
    }
    tmp3 = layoutMode === constants.PIP;
  }
  return tmp3;
}
function getConjureAppPictureInPictureFrameIds() {
  const allFrames = FramesStore.getAllFrames();
  const found = allFrames.filter(isConjureAppPictureInPictureFrame);
  return found.map((id) => id.id);
}
function closeToMakeRoom(arg0) {
  const frame = FramesStore.getFrame(arg0);
  let applicationId;
  if (frame != null) {
    applicationId = frame.applicationId;
  }
  let tmp3 = null;
  if (null != applicationId) {
    const application = ApplicationStore.getApplication(applicationId);
    let name;
    if (application != null) {
      name = application.name;
    }
    tmp3 = name;
  }
  closeFrameDefault(arg0);
  if (null != tmp3) {
    const obj = { text: null };
    const intl = util.intl;
    const obj2 = { appName: tmp3 };
    obj.text = intl.formatToPlainString(_modDef4499.jmMirO, obj2);
    ToastActionCreatorsDefault.open("CONJURE_APP_PIP_CLOSED_TO_MAKE_ROOM", obj);
    const tmp7Result = ToastActionCreatorsDefault;
  }
}
const FramesConstants = fn(5580);
({ asLaunched: closure_6, FrameLayoutModes: metroImportDefault } = FramesConstants);
const items = [FramesStore, UnsyncedUserSettingsStore, ApplicationStore, ConjureProjectStore];
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/conjure/background_frames/native/conjureAppPictureInPictureFrames.tsx",
);

export const MAX_FLOATING_APPS = 2;
export const FLOATING_APP_STORES = items;
export { canFloat };
export function getFloatableFrames() {
  const allFrames = FramesStore.getAllFrames();
  return allFrames.filter(canFloat);
}
export function getStrandedFloatingFrames() {
  const allFrames = FramesStore.getAllFrames();
  return allFrames.filter((id) => {
    let tmp3 = isConjureAppChannelFrameDefault(id);
    if (tmp3) {
      const tmp5 = closure_1_6(id);
      let layoutMode;
      if (tmp5 != null) {
        layoutMode = tmp5.data.layoutMode;
      }
      tmp3 = layoutMode === constants.PIP;
    }
    if (tmp3) {
      let tmp9 = isConjureAppChannelFrameDefault(id);
      if (tmp9) {
        tmp9 = frameRunsInBackgroundDefault(id, UnsyncedUserSettingsStore);
      }
      if (tmp9) {
        mainFrame = mainFrame.getMainFrame();
        id = undefined;
        if (mainFrame != null) {
          id = mainFrame.id;
        }
        tmp9 = id !== id.id;
      }
      tmp3 = !tmp9;
    }
    return tmp3;
  });
}
export { isConjureAppPictureInPictureFrame };
export { getConjureAppPictureInPictureFrameIds };
export function useConjureAppPictureInPictureFrameIds() {
  return initialize.useStateFromStoresArray(items, getConjureAppPictureInPictureFrameIds);
}
export function enterConjureAppPictureInPicture(id) {
  const frame = FramesStore.getFrame(id);
  if (null != frame) {
    let tmp3 = isConjureAppChannelFrameDefault(frame);
    if (tmp3) {
      tmp3 = frameRunsInBackgroundDefault(frame, UnsyncedUserSettingsStore);
    }
    if (tmp3) {
      const mainFrame = FramesStore.getMainFrame();
      id = undefined;
      if (mainFrame != null) {
        id = mainFrame.id;
      }
      tmp3 = id !== frame.id;
    }
    if (tmp3) {
      let tmp6 = isConjureAppChannelFrameDefault(frame);
      if (tmp6) {
        tmp6 = frameRunsInBackgroundDefault(frame, UnsyncedUserSettingsStore);
      }
      if (tmp6) {
        const mainFrame1 = FramesStore.getMainFrame();
        let id1;
        if (mainFrame1 != null) {
          id1 = mainFrame1.id;
        }
        tmp6 = id1 !== frame.id;
      }
      if (tmp6) {
        const tmp11 = timestampProducer(frame);
        let layoutMode;
        if (tmp11 != null) {
          layoutMode = tmp11.data.layoutMode;
        }
        tmp6 = layoutMode === constants.PIP;
      }
      if (!tmp6) {
        const allFrames = FramesStore.getAllFrames();
        const found = allFrames.filter(isConjureAppPictureInPictureFrame);
        const mapped = found.map((id) => id.id);
        const _Math = Math;
        const substr = mapped.slice(0, Math.max(0, mapped.length - 2 + 1));
        const item = substr.forEach(closeToMakeRoom);
        const obj2 = { frameId: id, layoutMode: constants.PIP };
        const result = FramesActionCreatorsDefault.updateFrameLayoutMode(obj2);
        const tmp20Result = FramesActionCreatorsDefault;
      }
    }
  }
}
export function exitConjureAppPictureInPicture(id) {
  const tmp = timestampProducer(FramesStore.getFrame(id));
  let layoutMode;
  if (tmp != null) {
    layoutMode = tmp.data.layoutMode;
  }
  if (layoutMode === constants.PIP) {
    const obj2 = { frameId: id, layoutMode: tmp3.FOCUSED };
    const result = FramesActionCreatorsDefault.updateFrameLayoutMode(obj2);
  }
}
