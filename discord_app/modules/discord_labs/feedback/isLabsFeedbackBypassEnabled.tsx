// discord_app/modules/discord_labs/feedback/isLabsFeedbackBypassEnabled.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import DevSettingsStore from "../../devtools/dev_settings/DevSettingsStore.tsx";
import DeveloperExperimentStore from "../../../stores/DeveloperExperimentStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/discord_labs/feedback/isLabsFeedbackBypassEnabled.tsx");

export default function isLabsFeedbackBypassEnabled() {
  let isDeveloper = DevSettingsStore.get("labs_feedback_bypass_timing_and_limits");
  if (isDeveloper) {
    isDeveloper = DeveloperExperimentStore.isDeveloper;
  }
  return isDeveloper;
}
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
