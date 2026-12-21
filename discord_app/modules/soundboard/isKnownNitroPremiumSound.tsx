// === Module 14754: isKnownNitroPremiumSound ===

// Module 14754 (isKnownNitroPremiumSound)
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils" /* 6815 */;
import SoundboardStore from "SoundboardStore" /* 5494 */;

require = fn;
const DEFAULT_SOUND_GUILD_ID = fn(6812).DEFAULT_SOUND_GUILD_ID;
const size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/isKnownNitroPremiumSound.tsx");

export default function isKnownNitroPremiumSound(soundPack) {
  if (null != soundPack.soundPack) {
    let result = NitroPremiumSoundUtils.isNitroPremiumSoundPack(soundPack.soundPack);
  } else {
    result = soundPack.guildId === DEFAULT_SOUND_GUILD_ID;
    if (result) {
      const premiumSounds = SoundboardStore.getPremiumSounds();
      result = premiumSounds.some((soundId) => soundId.soundId === soundPack.soundId);
    }
  }
  return result;
};