// === Module 16097: isLabsFeedbackBypassEnabled ===

// Module 16097 (isLabsFeedbackBypassEnabled)
import initialize from "initialize" /* 504 */;
import DevSettingsStore from "DevSettingsStore" /* 5926 */;
import DeveloperExperimentStore from "DeveloperExperimentStore" /* 9934 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/discord_labs/feedback/isLabsFeedbackBypassEnabled.tsx");

export default function isLabsFeedbackBypassEnabled() {
  let isDeveloper = DevSettingsStore.get("labs_feedback_bypass_timing_and_limits");
  if (isDeveloper) {
    isDeveloper = DeveloperExperimentStore.isDeveloper;
  }
  return isDeveloper;
};
export function useIsLabsFeedbackBypassEnabled() {
  items = [DevSettingsStore, DeveloperExperimentStore];
  return initialize.useStateFromStores(items, () => {
    isDeveloper = DevSettingsStore.get("labs_feedback_bypass_timing_and_limits");
    if (isDeveloper) {
      isDeveloper = isDeveloper.isDeveloper;
    }
    return isDeveloper;
  });
}