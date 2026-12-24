// === Module 8004: frameLaunchSteps ===

// Module 8004 (frameLaunchSteps)
import noopFrameLaunchTiming from "noopFrameLaunchTiming" /* 8005 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 8006 */;
import FramesStore from "FramesStore" /* 5579 */;

require = fn;
const makeFrameId = fn(5580).makeFrameId;
const size = fn(2);
let result = size.fileFinishedImporting("modules/frames/timing/frameLaunchSteps.tsx");

export function prefetchFrameLaunch(CONJURE_PREVIEW_PREFETCH, applicationId, conjurePreviewSurface) {
  const tmp = makeFrameId(applicationId, conjurePreviewSurface);
  if (null != FramesStore.getFrame(tmp)) {
    let NOOP_FRAME_LAUNCH_TIMING = noopFrameLaunchTiming.NOOP_FRAME_LAUNCH_TIMING;
    let tmp3 = require;
  } else {
    tmp3 = require;
    const obj = FrameLaunchTimingManager;
    NOOP_FRAME_LAUNCH_TIMING = obj.startLaunchTiming(CONJURE_PREVIEW_PREFETCH, tmp, applicationId, conjurePreviewSurface);
  }
  tmp3(8007).prefetchLaunchTicket(NOOP_FRAME_LAUNCH_TIMING, applicationId, conjurePreviewSurface);
  const tmp3Result = tmp3(8007);
  const result = tmp3(8007).prefetchFrameLaunchData(applicationId, NOOP_FRAME_LAUNCH_TIMING, { autoTrackExposure: true });
  const tmp3Result2 = tmp3(8007);
}