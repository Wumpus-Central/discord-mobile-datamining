// discord_app/modules/conjure/background_frames/conjureBackgroundFrames.tsx
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import getChannelIdForEmbeddedSurfaceDefault from "../../embedded_apps/utils/getChannelIdForEmbeddedSurface.tsx";
import conjureDMAppChannel from "../app_channel/conjureDMAppChannel.tsx";
import leaveFrame from "../../frames/leaveFrame.tsx";
import FramesActionCreatorsDefault from "../../frames/FramesActionCreators.native.tsx";
import conjurePinnedUseModeFrame from "conjurePinnedUseModeFrame.tsx";
import validateConjureAppFrame from "../../rpc/helpers/validateConjureAppFrame.tsx";
import conjureBackgroundFrameRules from "conjureBackgroundFrameRules.tsx";
import frameRunsInBackgroundDefault from "../../frames/frameRunsInBackground.tsx";
import conjureBackgroundFramePlatformDefault from "conjureBackgroundFramePlatform.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import FramesStore from "../../frames/FramesStore.tsx";
import UnsyncedUserSettingsStore from "../../user_settings/UnsyncedUserSettingsStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";

require = fn;
function isRunningInBackground(surface) {
  let isPictureInPicture = dependencyMap;
  let tmp2 = surface.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY;
  if (tmp2) {
    tmp2 = !conjureBackgroundFrameRules.isBuilderPreviewFrame(surface);
    const tmpResult = conjureBackgroundFrameRules;
  }
  if (tmp2) {
    tmp2 = !conjureBackgroundFramePlatformDefault.isInHostWindow(surface);
  }
  if (!tmp2) {
    return tmp2;
  } else {
    const mainFrame = FramesStore.getMainFrame();
    let id;
    if (mainFrame != null) {
      id = mainFrame.id;
    }
    if (id === surface.id) {
      const isActivityPopoutOpenResult = conjureBackgroundFramePlatformDefault.isActivityPopoutOpen();
      let isPictureInPictureResult = !isActivityPopoutOpenResult;
      if (!isActivityPopoutOpenResult) {
        isPictureInPicture = conjureBackgroundFramePlatformDefault.isPictureInPicture;
        isPictureInPictureResult = isPictureInPicture(surface);
        const tmp10Result = conjureBackgroundFramePlatformDefault;
      }
    } else {
      const tmp9 = !conjureBackgroundFramePlatformDefault.isOnScreen(surface.id);
    }
  }
}
function closeBackgroundedConjureAppFrames(applicationId, arg1) {
  if (obj.isConjureApplication(applicationId)) {
    const allFrames = FramesStore.getAllFrames();
    const iter = allFrames[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp7 = nextResult;
      let tmp8 = nextResult.applicationId === applicationId;
      if (tmp8) {
        tmp8 = tmp7.id !== arg1;
      }
      if (tmp8) {
        tmp8 = isRunningInBackground(tmp7);
      }
      if (tmp8) {
        let obj2 = leaveFrame;
        let leaveFrameResult = obj2.leaveFrame(tmp7.id);
      }
      continue;
    }
  }
  obj = validateConjureAppFrame;
}
const ChannelTypes = fn(1071).ChannelTypes;
const FramesConstants = fn(5580);
({ FrameIntent: closure_8, makeFrameId: closure_9 } = FramesConstants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/conjureBackgroundFrames.tsx");

export default function useConjureFrameHandoff(arg0, arg1) {
  closure_0 = arg0;
  let tmp = null;
  if (null != arg1) {
    tmp = closure_9(arg0, arg1);
  }
  closure_1 = tmp;
  items = [arg0, tmp];
  const effect = noop.useEffect(() => {
    if (null != closure_1) {
      closeBackgroundedConjureAppFrames(closure_0, closure_1);
      frame = FramesStore.getFrame(closure_1);
      if (null != frame) {
        if (!obj6.isActivityPopoutOpen()) {
          const mainFrame = FramesStore.getMainFrame();
          let id;
          if (mainFrame != null) {
            id = mainFrame.id;
          }
          if (frame.intent === constants.MAIN) {
            if (!tmp8) {
              FramesActionCreatorsDefault.promoteFrame(closure_1);
              const tmp15Result = FramesActionCreatorsDefault;
            }
            let result = FramesActionCreatorsDefault.resetFrameLayoutModes(closure_1);
            const tmp15Result3 = FramesActionCreatorsDefault;
          } else {
            let isConjureApplicationResult = tmp8;
            if (tmp8) {
              isConjureApplicationResult = validateConjureAppFrame.isConjureApplication(frame.applicationId);
            }
            if (isConjureApplicationResult) {
              FramesActionCreatorsDefault.clearMainFrameSlot();
              const tmp15Result4 = FramesActionCreatorsDefault;
            }
          }
        }
        obj6 = conjureBackgroundFramePlatformDefault;
      }
      return () => {
        frame = frame.getFrame(closure_1_1);
        if (null != frame) {
          let result = closure_0(dependencyMap[6]).shouldRunInBackgroundOnRelease(frame);
          if (result) {
            result = !closure_0(dependencyMap[6]).isBuilderPreviewFrame(frame);
            const tmp14Result = closure_0(dependencyMap[6]);
          }
          if (result) {
            result = !closure_1(dependencyMap[7]).hasOwnPictureInPicture(frame);
            const obj2 = closure_1(dependencyMap[7]);
          }
          if (result) {
            result = !closure_1(dependencyMap[7]).isInHostWindow(frame);
            const obj3 = closure_1(dependencyMap[7]);
          }
          if (result) {
            result = !closure_1(dependencyMap[7]).isActivityPopoutOpen();
            const obj4 = closure_1(dependencyMap[7]);
          }
          const intent = frame.intent;
          if (result) {
            if (intent === constants.INLINE) {
              closure_1(dependencyMap[8]).promoteFrame(closure_1_1);
              const obj6 = closure_1(dependencyMap[8]);
            }
            const result1 = closure_1(dependencyMap[7]).enterPictureInPicture(closure_1_1);
            const obj7 = closure_1(dependencyMap[7]);
          } else if (intent === constants.MAIN) {
            closure_1(dependencyMap[8]).demoteMainFrame(closure_1_1);
            const obj5 = closure_1(dependencyMap[8]);
          }
          const obj8 = closure_0(dependencyMap[6]);
        }
      };
    }
  }, items);
}
export function demoteStoppedMainSlotConjureFrame(id) {
  const frame = FramesStore.getFrame(id);
  let isConjureApplicationResult = null != frame;
  if (isConjureApplicationResult) {
    const mainFrame = FramesStore.getMainFrame();
    id = undefined;
    if (mainFrame != null) {
      id = mainFrame.id;
    }
    isConjureApplicationResult = id === id;
  }
  if (isConjureApplicationResult) {
    isConjureApplicationResult = frame.intent === constants.INLINE;
  }
  if (isConjureApplicationResult) {
    isConjureApplicationResult = validateConjureAppFrame.isConjureApplication(frame.applicationId);
  }
  if (isConjureApplicationResult) {
    isConjureApplicationResult = !frameRunsInBackgroundDefault(frame, UnsyncedUserSettingsStore);
  }
  if (isConjureApplicationResult) {
    isConjureApplicationResult = !conjureBackgroundFramePlatformDefault.isActivityPopoutOpen();
  }
  if (isConjureApplicationResult) {
    isConjureApplicationResult = conjureBackgroundFramePlatformDefault.isPictureInPicture(frame);
  }
  if (isConjureApplicationResult) {
    const result = conjureBackgroundFramePlatformDefault.exitMainSlotPictureInPicture(id);
  }
}
export { closeBackgroundedConjureAppFrames };
export function returnToConjureFrameSurface(frame) {
  if (frame.intent === constants.INLINE) {
    if (obj6.isConjureApplication(frame.applicationId)) {
      const conjurePinnedUseModeProjectId = conjurePinnedUseModeFrame.getConjurePinnedUseModeProjectId(frame);
      if (null != conjurePinnedUseModeProjectId) {
        return conjureBackgroundFramePlatformDefault.openPinnedApp(conjurePinnedUseModeProjectId);
      } else {
        const channel = ChannelStore.getChannel(getChannelIdForEmbeddedSurfaceDefault(frame.surface));
        if (null == channel) {
          return false;
        } else {
          if (channel.type === ChannelTypes.DM) {
            let instanceKey;
            if ("instanceKey" in frame.surface) {
              instanceKey = frame.surface.instanceKey;
            }
            const obj = { viewId: instanceKey };
            conjureDMAppChannel.openDMAppChannel(channel.id, obj);
            const tmp7Result2 = conjureDMAppChannel;
          }
          return conjureBackgroundFramePlatformDefault.openSurfaceChannel(frame.surface, channel);
        }
      }
      const tmp7Result = conjurePinnedUseModeFrame;
    }
    obj6 = validateConjureAppFrame;
  }
  return false;
}
