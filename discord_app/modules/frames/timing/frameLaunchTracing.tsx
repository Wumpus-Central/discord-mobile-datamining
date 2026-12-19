// === Module 7912: frameLaunchTracing ===

// Module 7912 (frameLaunchTracing)
import UserSettings from "UserSettings" /* 5127 */;
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 7913 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/timing/frameLaunchTracing.tsx");

export function isLaunchTracingEnabled() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.getSetting();
}
export function getLaunchTraceGrant() {
  const DeveloperMode = UserSettings.DeveloperMode;
  let grant = null;
  if (DeveloperMode.getSetting()) {
    grant = FrameTraceGrantStore.getGrant();
  }
  return grant;
}