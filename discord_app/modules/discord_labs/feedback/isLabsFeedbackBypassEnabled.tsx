// === Module 16110: isLabsFeedbackBypassEnabled ===

// Module 16110 (isLabsFeedbackBypassEnabled)
import initialize from "initialize" /* 504 */;
import DevSettingsStore from "DevSettingsStore" /* 5928 */;
import DeveloperExperimentStore from "DeveloperExperimentStore" /* 9939 */;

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