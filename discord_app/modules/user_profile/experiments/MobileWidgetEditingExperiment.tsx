// === Module 14956: MobileWidgetEditingExperiment ===

// Module 14956 (MobileWidgetEditingExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-10-mobile-widget-editing", kind: "user", defaultConfig: { enabled: false, manaDragAndDrop: false }, variations: null };
const obj2 = { 1: null, 2: { enabled: true, manaDragAndDrop: false } };
obj2[2] = { enabled: true, manaDragAndDrop: true };
obj.variations = obj2;
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/MobileWidgetEditingExperiment.tsx");

export function useIsMobileWidgetEditingEnabled(ProfileCustomizationSettingScreen) {
  return closure_0.useConfig({ location: ProfileCustomizationSettingScreen }).enabled;
}
export function useIsMobileWidgetManaDragAndDropEnabled(UserProfileWidgetGameDetailsReorderActionSheet) {
  return closure_0.useConfig({ location: UserProfileWidgetGameDetailsReorderActionSheet }).manaDragAndDrop;
}