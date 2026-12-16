// === Module 18625: preloadChannelAppFrame ===

// Module 18625 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 7902 */;
import loadEmbeddedAppCSPForLaunch from "loadEmbeddedAppCSPForLaunch" /* 7903 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7912 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7914 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18626 */;
import FramesStore from "FramesStore" /* 5500 */;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/frames/preloadChannelAppFrame.tsx");

export function preloadChannelAppFrame(id) {
  const tmp2 = getChannelAppLaunchTargetDefault(id);
  if (null != tmp2) {
    ({ frameId, applicationId, surface } = tmp2);
    if (null != FramesStore.getFrame(frameId)) {
      let frameLaunchTiming = FrameLaunchTimingManager.getFrameLaunchTiming(frameId);
      if (null == frameLaunchTiming) {
        const tmp6Result = FrameLaunchTimingManager;
        frameLaunchTiming = tmp6Result.startLaunchTiming(FrameLaunchTimingTypes.LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
      }
      const obj3 = { type: FrameLaunchTimingTypes.FrameLaunchCloseType.REUSED };
      frameLaunchTiming.finish(obj3);
    } else {
      frameLaunchSteps.prefetchFrameLaunch(FrameLaunchTimingTypes.LaunchTrigger.SIDEBAR_MOUSEDOWN, applicationId, surface);
    }
  }
}
export function preloadChannelAppFramePolicy(arg0) {
  const tmp2 = getChannelAppLaunchTargetDefault(arg0);
  let tmp3 = null != tmp2;
  if (tmp3) {
    tmp3 = null == FramesStore.getFrame(tmp2.frameId);
  }
  if (tmp3) {
    const result = loadEmbeddedAppCSPForLaunch.prefetchEmbeddedAppCSPOnHover(tmp2.applicationId);
  }
}