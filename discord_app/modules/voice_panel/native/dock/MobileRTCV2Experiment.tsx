// discord_app/modules/voice_panel/native/dock/MobileRTCV2Experiment.tsx
import ApexExperiment from "../../../experiments/apex/index.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const obj = {
  kind: "user",
  name: "2026-10-mobile-rtc-v2",
  defaultConfig: { enabled: false, animateSpeakerLevels: false },
  variations: null,
};
const obj2 = { 1: null, 2: { enabled: true, animateSpeakerLevels: false } };
obj2[2] = { enabled: true, animateSpeakerLevels: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/MobileRTCV2Experiment.tsx");

export const MobileRTCV2Experiment = apexExperiment;
export function useShouldAnimateSpeakerLevels(VoicePanelDock) {
  return apexExperiment.useConfig({ location: VoicePanelDock }).animateSpeakerLevels;
}
export function useIsMobileRTCV2Enabled(ChannelSafeAreaBottom) {
  return apexExperiment.useConfig({ location: ChannelSafeAreaBottom }).enabled;
}
export function isMobileRTCV2Enabled(VoicePanelManager) {
  return apexExperiment.getConfig({ location: VoicePanelManager }).enabled;
}
