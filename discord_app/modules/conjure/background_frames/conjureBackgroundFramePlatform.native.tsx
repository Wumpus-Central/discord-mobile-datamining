// discord_app/modules/conjure/background_frames/conjureBackgroundFramePlatform.native.tsx
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import transitionToChannel from "../../routing/transitionToChannel.tsx";
import FramesActionCreatorsDefault from "../../frames/FramesActionCreators.native.tsx";
import isConjureAppChannelFrameDefault from "isConjureAppChannelFrame.tsx";
import conjureAppPictureInPictureFrames from "native/conjureAppPictureInPictureFrames.tsx";
import FramePoolManagerDefault from "../../frames/native/FramePoolManager.tsx";
import FramesStore from "../../frames/FramesStore.tsx";

require = fn;
const ActivityPanelModes = fn(5582).ActivityPanelModes;
const FramesConstants = fn(5580);
({ asLaunched: hasOwnProperty, FrameLayoutModes: closure_6 } = FramesConstants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/conjureBackgroundFramePlatform.native.tsx");

export default {
  isInHostWindow() {
    return false;
  },
  isActivityPopoutOpen() {
    return false;
  },
  hasOwnPictureInPicture(frame) {
    return isConjureAppChannelFrameDefault(frame);
  },
  isPictureInPicture(frame) {
    const tmp = hasOwnProperty(frame);
    let activityPanelMode;
    if (tmp != null) {
      activityPanelMode = tmp.data.activityPanelMode;
    }
    return activityPanelMode === ActivityPanelModes.PIP;
  },
  enterPictureInPicture(frameId) {
    FramesActionCreatorsDefault.updateFramePanelMode(frameId, ActivityPanelModes.PIP);
    const result = FramesActionCreatorsDefault.updateFrameLayoutMode({ frameId, layoutMode: constants.PIP });
  },
  exitMainSlotPictureInPicture(id) {
    FramesActionCreatorsDefault.demoteMainFrame(id);
  },
  isOnScreen(id) {
    const frame = FramesStore.getFrame(id);
    let tmp2 = null == frame;
    if (!tmp2) {
      tmp2 = !conjureAppPictureInPictureFrames.isConjureAppPictureInPictureFrame(frame);
    }
    if (tmp2) {
      tmp2 = null != FramePoolManagerDefault.getWinningTarget(id);
    }
    return tmp2;
  },
  openSurfaceChannel(surface, channel) {
    let flag = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
    if (flag) {
      transitionToChannel.transitionToChannel(channel.id);
      flag = true;
      const tmpResult = transitionToChannel;
    }
    return flag;
  },
  openPinnedApp() {
    return false;
  },
  focusMainSlotFrame(id) {
    FramesActionCreatorsDefault.updateFramePanelMode(id, ActivityPanelModes.PANEL);
    const result = FramesActionCreatorsDefault.updateFrameLayoutMode({ frameId: id, layoutMode: constants.FOCUSED });
    return true;
  },
};
