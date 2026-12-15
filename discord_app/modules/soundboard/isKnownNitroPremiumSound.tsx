// === Module 14561: isKnownNitroPremiumSound ===

// Module 14561 (isKnownNitroPremiumSound)
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils" /* 6812 */;
import SoundboardStore from "SoundboardStore" /* 5511 */;

require = fn;
const DEFAULT_SOUND_GUILD_ID = fn(6809).DEFAULT_SOUND_GUILD_ID;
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