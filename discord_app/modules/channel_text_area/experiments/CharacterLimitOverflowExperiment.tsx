// === Module 13313: CharacterLimitOverflowExperiment ===

// Module 13313 (CharacterLimitOverflowExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-10-composer-character-limit-overflow", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/channel_text_area/experiments/CharacterLimitOverflowExperiment.tsx");

export const CharacterLimitOverflowExperiment = apexExperiment;
export function useIsCharacterLimitOverflowEnabled(autoTrackExposure) {
  let enabled = autoTrackExposure;
  if (autoTrackExposure) {
    enabled = apexExperiment.useConfig({ location: "ChannelTextAreaContainer" }, obj).enabled;
  }
  return enabled;
}