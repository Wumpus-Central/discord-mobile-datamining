// === Module 19154: trackSoundPreviewed ===

// Module 19154 (trackSoundPreviewed)
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import SoundboardUtils from "SoundboardUtils" /* 14705 */;
import UserStore from "UserStore" /* 1391 */;

require = fn;
const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/soundboard/trackSoundPreviewed.tsx");

export default function trackSoundPreviewed(sound) {
  sound = sound.sound;
  ({ channel, location_stack, location_guild_id } = sound);
  const obj2 = { sound_id: sound.soundId, sound_name: sound.name, sound_guild_id: sound.guildId, location_guild_id, location_stack, is_locked: null };
  const obj = AnalyticsUtilsDefault;
  obj2.is_locked = !SoundboardUtils.canUseSoundboardSound(UserStore.getCurrentUser(), sound, channel);
  obj.track(AnalyticEvents.EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED, obj2);
};