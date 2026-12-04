// === Module 18859: SoundboardNewSoundsBadgeMobileExperiment ===

// Module 18859 (SoundboardNewSoundsBadgeMobileExperiment)
import ChannelStore from "ChannelStore" /* 5067 */;

const require = globalThis.__r;

const require = fn;
const ApexExperiment = fn(1454);
const obj2 = { kind: "user", name: "2026-12-soundboard-new-sounds-badge-mobile", defaultConfig: { enabled: false }, variations: null };
const obj3 = { 1: null };
obj3[1] = { enabled: true };
obj2.variations = obj3;
const apexExperiment = ApexExperiment.createApexExperiment(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/soundboard/native/SoundboardNewSoundsBadgeMobileExperiment.tsx");

export const SoundboardNewSoundsBadgeMobileExperiment = apexExperiment;
export function useShowSoundboardNewSoundsDotMobile(channelId, VoicePanelDockSoundboardButton) {
  _require = channelId;
  items = [ChannelStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    const channel = ChannelStore.getChannel(closure_0);
    let guildId;
    if (channel != null) {
      guildId = channel.getGuildId();
    }
    return guildId;
  });
  const obj = require("initialize");
  const guildHasNewSounds = require("useSoundboardNewSounds").useGuildHasNewSounds(stateFromStores);
  return guildHasNewSounds;
}