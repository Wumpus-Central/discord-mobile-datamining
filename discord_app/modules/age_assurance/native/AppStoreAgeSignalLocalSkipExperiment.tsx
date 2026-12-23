// discord_app/modules/age_assurance/native/AppStoreAgeSignalLocalSkipExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const obj = {
  kind: "user",
  name: "2026-12-app-store-age-signal-local-skip",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/age_assurance/native/AppStoreAgeSignalLocalSkipExperiment.tsx");

export function isAppStoreAgeSignalLocalSkipEnabled(location) {
  return config.getConfig({ location }).enabled;
}
