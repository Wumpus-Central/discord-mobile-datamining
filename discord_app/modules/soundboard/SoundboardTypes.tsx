// discord_app/modules/soundboard/SoundboardTypes.tsx
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/soundboard/SoundboardTypes.tsx");

export const SoundButtonOverlay = {
  NONE: 0,
  [0]: "NONE",
  PLAY: 1,
  [1]: "PLAY",
  ADD: 2,
  [2]: "ADD",
  SOUNDMOJI: 3,
  [3]: "SOUNDMOJI",
};
export const AnalyticsSoundType = { ENTRY: "entry_sound", EXIT: "exit_sound", DEFAULT: "default", ECHO: "echo" };
export const AnalyticsChangeType = { ADDED: "added", UPDATED: "updated", REMOVED: "removed" };
export const AnalyticsSoundSource = { DEFAULT: "default", CUSTOM: "custom" };
export function soundboardSoundFromAPI(body, guild_id) {
  ({ sound_pack, available } = body);
  ({ sound_id, emoji_id, emoji_name, user_id } = body);
  const merged = Object.assign(
    body,
    Object.assign({ sound_id: 0, emoji_id: 0, emoji_name: 0, user_id: 0, sound_pack: 0, available: 0 }),
  );
  const obj2 = {};
  const merged1 = Object.assign(merged);
  obj2.soundId = sound_id;
  obj2.guildId = guild_id;
  obj2.emojiId = emoji_id;
  obj2.emojiName = emoji_name;
  obj2.userId = user_id;
  obj2.soundPack = sound_pack;
  if (available == null) {
    available = tmp2;
  }
  obj2.available = available;
  return obj2;
}
export function soundboardSoundToAPI(item) {
  ({ soundId, guildId, emojiId, emojiName, userId, soundPack } = item);
  const obj = {};
  const merged = Object.assign(
    Object.assign(item, Object.assign({ soundId: 0, guildId: 0, emojiId: 0, emojiName: 0, userId: 0, soundPack: 0 })),
  );
  obj.sound_id = soundId;
  obj.guild_id = guildId;
  obj.emoji_id = emojiId;
  obj.emoji_name = emojiName;
  obj.user_id = userId;
  obj.sound_pack = soundPack;
  return obj;
}
export const SoundboardSoundGridSectionType = {
  FAVORITES: 0,
  [0]: "FAVORITES",
  GUILD: 1,
  [1]: "GUILD",
  DEFAULTS: 2,
  [2]: "DEFAULTS",
  SEARCH: 3,
  [3]: "SEARCH",
  FREQUENTLY_USED: 4,
  [4]: "FREQUENTLY_USED",
  TOP_SOUNDS: 5,
  [5]: "TOP_SOUNDS",
  NITRO_PREMIUM: 6,
  [6]: "NITRO_PREMIUM",
};
export const SoundboardSoundItemType = { SOUND: 0, [0]: "SOUND", ADD_SOUND: 1, [1]: "ADD_SOUND" };
