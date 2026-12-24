// === Module 12373: VoiceMessagePlaybackSpeed ===

// Module 12373 (VoiceMessagePlaybackSpeed)
import NativeAudioPlayerModuleDefault from "NativeAudioPlayerModule" /* 12374 */;
import MobileVoiceMessagePlaybackSpeedExperiment2 from "MobileVoiceMessagePlaybackSpeedExperiment" /* 12375 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/voice_messages/native/VoiceMessagePlaybackSpeed.tsx");

export function getIsVoiceMessagePlaybackSpeedEnabled(VoiceMessagesPlaybackManager) {
  const configurePlaybackRate = NativeAudioPlayerModuleDefault.configurePlaybackRate;
  let enabled = typeof configurePlaybackRate === "function";
  if (typeof configurePlaybackRate === "function") {
    const MobileVoiceMessagePlaybackSpeedExperiment = MobileVoiceMessagePlaybackSpeedExperiment2.MobileVoiceMessagePlaybackSpeedExperiment;
    const obj = { location: VoiceMessagesPlaybackManager };
    enabled = MobileVoiceMessagePlaybackSpeedExperiment.getConfig(obj).enabled;
  }
  return enabled;
}
export function useIsVoiceMessagePlaybackSpeedEnabled(MediaPlaybackPip) {
  const MobileVoiceMessagePlaybackSpeedExperiment = MobileVoiceMessagePlaybackSpeedExperiment2.MobileVoiceMessagePlaybackSpeedExperiment;
  const configurePlaybackRate = NativeAudioPlayerModuleDefault.configurePlaybackRate;
  let enabled = typeof configurePlaybackRate === "function";
  if (typeof configurePlaybackRate === "function") {
    enabled = MobileVoiceMessagePlaybackSpeedExperiment.useConfig(obj).enabled;
  }
  return enabled;
}