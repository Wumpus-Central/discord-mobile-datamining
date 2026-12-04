// === Module 14261: VoiceChannelEffectsActionCreators ===

// Module 14261 (VoiceChannelEffectsActionCreators)
import EmojiStore from "EmojiStore" /* 6090 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5121 */;
import VoiceChannelEffectsPersistedStore from "VoiceChannelEffectsPersistedStore" /* 14262 */;

const require = fn;
const constants = fn(14085).VoiceChannelEffectAnimationType;
const Constants = fn(1071);
({ Endpoints: metroImportDefault, NOOP_NULL: closure_8 } = Constants);
const DEFAULT_SOUND_GUILD_ID = fn(6714).DEFAULT_SOUND_GUILD_ID;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_channel_effects/VoiceChannelEffectsActionCreators.tsx");

export const VoiceChannelEffectSentLocation = { EMOJI_PICKER: "emoji_picker", EFFECT_BAR: "effect_bar" };
export function sendVoiceChannelCustomCallSoundEffect(id, sound, arg2) {
  const abortController = new AbortController();
  const obj = abortController(12);
  let BASIC = VoiceChannelEffectsPersistedStore.getState().animationType;
  if (BASIC == null) {
    BASIC = constants.BASIC;
  }
  const obj2 = { animation_type: BASIC, animation_id: null };
  const throttleResult = abortController(12).throttle(() => {
    if (SelectedChannelStore.getVoiceChannelId() !== abortController) {
      abortController.abort();
    }
  }, 1000);
  obj2.animation_id = abortController(14084).sampleAnimationId(BASIC, abortController(14084).CUSTOM_CALL_SOUND_ANIMATION_RANGE);
  const HTTP = tmp2(1287).HTTP;
  const request = { url: closure_7.CUSTOM_CALL_SOUNDS(id), body: obj2, signal: abortController.signal, onRequestProgress: throttleResult, rejectWithError: true };
  const tmp2Result = abortController(14084);
  HTTP.post(request).then(closure_8, () => {

  });
  const postResult = HTTP.post(request);
  items = [abortController(7663).CHANNEL_CALL];
  abortController(14263)(items, arg2, sound, abortController(6716).AnalyticsSoundType.ENTRY);
  const tmp7 = abortController(14263);
}
export function sendVoiceChannelSoundboardEffect(id, emojiId, arg2, items, arg4) {
  let customEmojiById = null;
  if (null != emojiId.emojiId) {
    customEmojiById = EmojiStore.getCustomEmojiById(emojiId.emojiId);
  }
  const abortController = new AbortController();
  const obj2 = { sound_id: emojiId.soundId, emoji_id: emojiId.emojiId, emoji_name: null };
  let emojiName = emojiId.emojiName;
  const obj = abortController(12);
  if (emojiName == null) {
    let name;
    if (customEmojiById != null) {
      name = customEmojiById.name;
    }
    emojiName = name;
  }
  obj2.emoji_name = emojiName;
  if (emojiId.guildId !== DEFAULT_SOUND_GUILD_ID) {
    obj2.source_guild_id = emojiId.guildId;
  }
  const HTTP = tmp4(1287).HTTP;
  const request = {
    url: closure_7.SEND_SOUNDBOARD_SOUND(id),
    body: obj2,
    signal: abortController.signal,
    onRequestProgress: abortController(12).throttle(() => {
      if (SelectedChannelStore.getVoiceChannelId() !== abortController) {
        abortController.abort();
      }
    }, 1000),
    rejectWithError: true
  };
  const throttleResult = abortController(12).throttle(() => {
    if (SelectedChannelStore.getVoiceChannelId() !== abortController) {
      abortController.abort();
    }
  }, 1000);
  HTTP.post(request).then(closure_8, () => {

  });
  const postResult = HTTP.post(request);
  if (items == null) {
    items = [];
  }
  abortController(14263)(items, arg2, emojiId, abortController(6716).AnalyticsSoundType.DEFAULT, arg4);
  const tmp9 = abortController(14263);
}
export function sendVoiceChannelSoundboardEcho(id, soundId, arg2, arg3) {
  items = arg3;
  const abortController = new AbortController();
  const obj = abortController(12);
  const obj2 = { sound_id: soundId.soundId, source_guild_id: soundId.guildId };
  const tmp2 = abortController;
  const HTTP = abortController(1287).HTTP;
  const request = {
    url: closure_7.SEND_SOUNDBOARD_ECHO(id),
    body: obj2,
    signal: abortController.signal,
    onRequestProgress: abortController(12).throttle(() => {
      if (SelectedChannelStore.getVoiceChannelId() !== abortController) {
        abortController.abort();
      }
    }, 1000),
    rejectWithError: true
  };
  const throttleResult = abortController(12).throttle(() => {
    if (SelectedChannelStore.getVoiceChannelId() !== abortController) {
      abortController.abort();
    }
  }, 1000);
  HTTP.post(request).then(closure_8, () => {

  });
  const postResult = HTTP.post(request);
  if (arg3 == null) {
    items = [];
  }
  abortController(14263)(items, arg2, soundId, tmp2(6716).AnalyticsSoundType.ECHO);
  const tmp6 = abortController(14263);
}