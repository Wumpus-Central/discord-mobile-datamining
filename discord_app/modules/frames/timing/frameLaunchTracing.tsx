// discord_app/modules/frames/timing/frameLaunchTracing.tsx
import UserSettings from "../../user_settings/UserSettings.tsx";
import FrameTraceGrantStore from "FrameTraceGrantStore.tsx";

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
