// === Module 18044: AnimatedAssetAndroidMaskedVideoExperiment ===

// Module 18044 (AnimatedAssetAndroidMaskedVideoExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let closure_0 = ApexExperiment.createApexExperiment({ name: "2026-11-animated-asset-android-masked-video", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/design/AnimatedAssetAndroidMaskedVideoExperiment.tsx");

export function useIsAnimatedAssetAndroidMaskedVideoEnabled(AnimatedAsset) {
  return closure_0.useConfig({ location: AnimatedAsset }).enabled;
}