// discord_app/modules/voice_channel_effects/VoiceChannelEffectsActionCreators.tsx
import QualtricsActionCreators from "../qualtrics/QualtricsActionCreators.tsx";
import SurveyActionTypes from "../../../discord_common/js/shared/shared-constants/SurveyActionTypes.tsx";
import EmojiStore from "../emojis/EmojiStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import VoiceStateStore from "../../stores/VoiceStateStore.tsx";
import VoiceChannelEffectsPersistedStore from "VoiceChannelEffectsPersistedStore.tsx";

const require = globalThis.__r;

require = fn;
const constants = fn(14694).VoiceChannelEffectAnimationType;
const Constants = fn(1071);
({ Endpoints: closure_8, NOOP_NULL: closure_9 } = Constants);
const DEFAULT_SOUND_GUILD_ID = fn(6910).DEFAULT_SOUND_GUILD_ID;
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
    let tmp2 = SelectedChannelStore.getVoiceChannelId() !== abortController;
    if (tmp2) {
      tmp2 = null == VoiceStateStore.getVoiceStateForChannel(tmp);
    }
    if (tmp2) {
      abortController.abort();
    }
  }, 1000);
  obj2.animation_id = abortController(14693).sampleAnimationId(
    BASIC,
    abortController(14693).CUSTOM_CALL_SOUND_ANIMATION_RANGE,
  );
  const HTTP = tmp2(1289).HTTP;
  const request = {
    url: closure_8.CUSTOM_CALL_SOUNDS(id),
    body: obj2,
    signal: abortController.signal,
    onRequestProgress: throttleResult,
    rejectWithError: true,
  };
  const tmp2Result = abortController(14693);
  HTTP.post(request).then(closure_9, () => {});
  const postResult = HTTP.post(request);
  items = [abortController(7861).CHANNEL_CALL];
  abortController(14872)(items, arg2, sound, abortController(6912).AnalyticsSoundType.ENTRY);
  const tmp7 = abortController(14872);
}
export function sendVoiceChannelSoundboardEffect(id, emojiId, arg2, items, arg4) {
  _require = id;
  let customEmojiById = null;
  if (null != emojiId.emojiId) {
    customEmojiById = EmojiStore.getCustomEmojiById(emojiId.emojiId);
  }
  closure_129_0 = id;
  const abortController = new AbortController();
  closure_129_1 = abortController;
  const obj2 = { sound_id: emojiId.soundId, emoji_id: emojiId.emojiId, emoji_name: null };
  let emojiName = emojiId.emojiName;
  let obj = require("apply");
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
  const HTTP = tmp4(1289).HTTP;
  const request = {
    url: closure_8.SEND_SOUNDBOARD_SOUND(id),
    body: obj2,
    signal: abortController.signal,
    onRequestProgress: require("apply").throttle(() => {
      let tmp2 = SelectedChannelStore.getVoiceChannelId() !== abortController;
      if (tmp2) {
        tmp2 = null == VoiceStateStore.getVoiceStateForChannel(tmp);
      }
      if (tmp2) {
        abortController.abort();
      }
    }, 1000),
    rejectWithError: true,
  };
  const throttleResult = require("apply").throttle(() => {
    let tmp2 = SelectedChannelStore.getVoiceChannelId() !== abortController;
    if (tmp2) {
      tmp2 = null == VoiceStateStore.getVoiceStateForChannel(tmp);
    }
    if (tmp2) {
      abortController.abort();
    }
  }, 1000);
  HTTP.post(request).then(
    () => {
      if (SelectedChannelStore.getVoiceChannelId() === closure_0) {
        QualtricsActionCreators.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.SOUNDBOARD_SOUND_SENT);
      }
    },
    () => {},
  );
  const postResult = HTTP.post(request);
  if (items == null) {
    items = [];
  }
  abortController(14872)(items, arg2, emojiId, require("SoundboardTypes").AnalyticsSoundType.DEFAULT, arg4);
  const tmp9 = abortController(14872);
}
export function sendVoiceChannelSoundboardEcho(id, soundId, arg2, arg3) {
  items = arg3;
  const abortController = new AbortController();
  const obj = abortController(12);
  const obj2 = { sound_id: soundId.soundId, source_guild_id: soundId.guildId };
  let tmp2 = abortController;
  const HTTP = abortController(1289).HTTP;
  const request = {
    url: closure_8.SEND_SOUNDBOARD_ECHO(id),
    body: obj2,
    signal: abortController.signal,
    onRequestProgress: abortController(12).throttle(() => {
      let tmp2 = SelectedChannelStore.getVoiceChannelId() !== abortController;
      if (tmp2) {
        tmp2 = null == VoiceStateStore.getVoiceStateForChannel(tmp);
      }
      if (tmp2) {
        abortController.abort();
      }
    }, 1000),
    rejectWithError: true,
  };
  const throttleResult = abortController(12).throttle(() => {
    let tmp2 = SelectedChannelStore.getVoiceChannelId() !== abortController;
    if (tmp2) {
      tmp2 = null == VoiceStateStore.getVoiceStateForChannel(tmp);
    }
    if (tmp2) {
      abortController.abort();
    }
  }, 1000);
  HTTP.post(request).then(closure_9, () => {});
  const postResult = HTTP.post(request);
  if (arg3 == null) {
    items = [];
  }
  abortController(14872)(items, arg2, soundId, tmp2(6912).AnalyticsSoundType.ECHO);
  const tmp6 = abortController(14872);
}
