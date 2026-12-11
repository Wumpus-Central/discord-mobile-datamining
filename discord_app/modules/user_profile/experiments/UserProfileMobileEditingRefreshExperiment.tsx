// === Module 16518: UserProfileMobileEditingRefreshExperiment ===

// Module 16518 (UserProfileMobileEditingRefreshExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-user-profile-mobile-editing-refresh", kind: "user", defaultConfig: { enabled: false, defaultSection: "content" }, variations: null };
const obj2 = { 1: null, 2: { enabled: true, defaultSection: "content" } };
obj2[2] = { enabled: true, defaultSection: "styles" };
obj.variations = obj2;
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/UserProfileMobileEditingRefreshExperiment.tsx");

export function useUserProfileEditingRefreshConfig(ProfileCustomizationSettingScreenExperimentWrapper) {
  return closure_0.useConfig({ location: ProfileCustomizationSettingScreenExperimentWrapper });
}