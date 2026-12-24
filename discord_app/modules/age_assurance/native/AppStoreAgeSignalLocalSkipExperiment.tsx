// === Module 8401: AppStoreAgeSignalLocalSkipExperiment ===

// Module 8401 (AppStoreAgeSignalLocalSkipExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-12-app-store-age-signal-local-skip", defaultConfig: { enabled: false }, variations: null };
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/age_assurance/native/AppStoreAgeSignalLocalSkipExperiment.tsx");

export function isAppStoreAgeSignalLocalSkipEnabled(location) {
  return config.getConfig({ location }).enabled;
}