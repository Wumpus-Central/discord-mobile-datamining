// === Module 18864: SoundboardMobileNUXExperiment ===

// Module 18864 (SoundboardMobileNUXExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-12-soundboard-mobile-nux", defaultConfig: { enabled: false }, variations: null };
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/SoundboardMobileNUXExperiment.tsx");

export function useSoundboardMobileNUXConfig(location) {
  let autoTrackExposure = location.trackExposure;
  if (autoTrackExposure === undefined) {
    autoTrackExposure = true;
  }
  return closure_0.useConfig({ location: location.location }, { autoTrackExposure });
}