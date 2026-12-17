// discord_app/modules/channel_text_area/experiments/CharacterLimitOverflowExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-10-composer-character-limit-overflow",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/channel_text_area/experiments/CharacterLimitOverflowExperiment.tsx");

export const CharacterLimitOverflowExperiment = apexExperiment;
export function useIsCharacterLimitOverflowEnabled(autoTrackExposure) {
  let enabled = autoTrackExposure;
  if (autoTrackExposure) {
    enabled = apexExperiment.useConfig({ location: "ChannelTextAreaContainer" }, obj).enabled;
  }
  return enabled;
}
