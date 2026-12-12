// discord_app/modules/voice_messages/experiments/MobileVoiceMessagePlaybackSpeedExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-11-mobile-voice-message-playback-speed",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting(
  "modules/voice_messages/experiments/MobileVoiceMessagePlaybackSpeedExperiment.tsx",
);

export const MobileVoiceMessagePlaybackSpeedExperiment = apexExperiment;
