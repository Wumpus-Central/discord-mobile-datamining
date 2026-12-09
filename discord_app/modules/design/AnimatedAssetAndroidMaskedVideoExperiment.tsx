// discord_app/modules/design/AnimatedAssetAndroidMaskedVideoExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

let closure_0 = ApexExperiment.createApexExperiment({
  name: "2026-11-animated-asset-android-masked-video",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/design/AnimatedAssetAndroidMaskedVideoExperiment.tsx");

export function useIsAnimatedAssetAndroidMaskedVideoEnabled(AnimatedAsset) {
  return closure_0.useConfig({ location: AnimatedAsset }).enabled;
}
