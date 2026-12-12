// === Module 15312: UserProfilePremiumTryItOutMobileRefreshExperiment ===

// Module 15312 (UserProfilePremiumTryItOutMobileRefreshExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-09-user-profile-premium-try-it-out-mobile-refresh", kind: "user", defaultConfig: { enabled: false }, variations: null };
const obj2 = { 1: null, 2: { enabled: true, shuffleButtonLocation: "header" } };
obj2[2] = { enabled: true, shuffleButtonLocation: "inline", showNitroBasicPurchaseWarning: true };
obj.variations = obj2;
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/UserProfilePremiumTryItOutMobileRefreshExperiment.tsx");

export function useTryItOutMobileRefreshConfig(DisplayNameStylesFlywheelMobileActionSheet) {
  let autoTrackExposure = hasItem;
  if (hasItem === undefined) {
    autoTrackExposure = true;
  }
  return closure_0.useConfig({ location: DisplayNameStylesFlywheelMobileActionSheet }, { autoTrackExposure });
}