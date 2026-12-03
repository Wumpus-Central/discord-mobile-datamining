// discord_app/modules/checkpoint/CheckpointExperiments.tsx
import ApexExperiment_mod from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

let ApexExperiment = ApexExperiment_mod;
let closure_0 = ApexExperiment.createApexExperiment({
  name: "2026-09-build-a-bear",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
let ApexExperiment = ApexExperiment_mod;
let closure_1 = ApexExperiment.createApexExperiment({
  name: "2026-09-build-a-bear-cards",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
let ApexExperiment = ApexExperiment_mod;
let closure_2 = ApexExperiment.createApexExperiment({
  name: "2026-10-build-a-bear-qa",
  kind: "user",
  defaultConfig: { mode: "off" },
  variations: { 0: { mode: "off" }, 1: { mode: "all" }, 2: { mode: "reset_only" } },
});
let ApexExperiment = ApexExperiment_mod;
let closure_3 = ApexExperiment.createApexExperiment({
  name: "2026-11-checkpoint-intro",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
let ApexExperiment = ApexExperiment_mod;
let closure_4 = ApexExperiment.createApexExperiment({
  name: "2026-11-build-a-bear-images",
  kind: "user",
  defaultConfig: { canSaveImages: false },
  variations: { 0: { canSaveImages: false }, 1: { canSaveImages: true } },
});
const result = size.fileFinishedImporting("modules/checkpoint/CheckpointExperiments.tsx");

export function useIsCheckpointEnabled(CheckpointProfileEntrypoint) {
  return closure_0.useConfig({ location: CheckpointProfileEntrypoint }).enabled;
}
export function getIsCheckpointEnabled(getCheckpointClickable) {
  return closure_0.getConfig({ location: getCheckpointClickable }).enabled;
}
export function useIsCheckpointCardEnabled(Checkpoint2026ForwardPreview) {
  return closure_1.useConfig({ location: Checkpoint2026ForwardPreview }).enabled;
}
export function getIsCheckpointCardEnabled(transformCheckpointCardToRowGeneratedComponent) {
  return closure_1.getConfig({ location: transformCheckpointCardToRowGeneratedComponent }).enabled;
}
export function useCheckpointQAMode(CheckpointProfileEntrypoint) {
  return closure_2.useConfig({ location: CheckpointProfileEntrypoint }).mode;
}
export function useIsCheckpointIntroEnabled(location) {
  return closure_3.useConfig({ location }).enabled;
}
export function useIsCheckpointImageSaveEnabled(location) {
  return closure_4.useConfig({ location }).canSaveImages;
}
export function isCheckpointImageSaveEnabled(location) {
  let canSaveImages = closure_1.getConfig({ location }).enabled;
  if (canSaveImages) {
    const obj2 = { location };
    canSaveImages = closure_4.getConfig(obj2).canSaveImages;
  }
  return canSaveImages;
}
