// === Module 12169: conjureBackgroundFramePlatform ===

// Module 12169 (conjureBackgroundFramePlatform)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import transitionToChannel from "transitionToChannel" /* 5966 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10110 */;
import isConjureAppChannelFrameDefault from "isConjureAppChannelFrame" /* 12170 */;
import conjureAppPictureInPictureFrames from "conjureAppPictureInPictureFrames" /* 12171 */;
import FramePoolManagerDefault from "FramePoolManager" /* 12174 */;
import FramesStore from "FramesStore" /* 5579 */;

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
  }
};