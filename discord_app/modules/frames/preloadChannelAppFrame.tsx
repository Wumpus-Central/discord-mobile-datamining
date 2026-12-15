// === Module 18610: preloadChannelAppFrame ===

// Module 18610 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 7896 */;
import loadEmbeddedAppCSPForLaunch from "loadEmbeddedAppCSPForLaunch" /* 7897 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7906 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7908 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18611 */;
import FramesStore from "FramesStore" /* 5497 */;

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