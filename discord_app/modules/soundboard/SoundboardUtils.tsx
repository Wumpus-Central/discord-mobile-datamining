// discord_app/modules/soundboard/SoundboardUtils.tsx
import useStateFromStores from "../../../discord_common/js/packages/flux/useStateFromStores.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import PremiumUtilsDefault from "../../utils/PremiumUtils.tsx";
import UserSettings from "../user_settings/UserSettings.tsx";
import dismissible_content from "../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import UserUtils from "../../utils/UserUtils.tsx";
import AppAnalyticsUtilsDefault from "../app_analytics/AppAnalyticsUtils.tsx";
import SoundboardTypes from "SoundboardTypes.tsx";
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils.tsx";
import SoundboardActionCreators from "SoundboardActionCreators.tsx";
import useMuteStates from "../video_calls/useMuteStates.tsx";
import VoiceChannelEffectsActionCreators from "../voice_channel_effects/VoiceChannelEffectsActionCreators.tsx";
import getCurrentVoiceChannelDefault from "../rpc/helpers/getCurrentVoiceChannel.tsx";
import getSoundboardSectionKindDefault from "getSoundboardSectionKind.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import UserSettingsProtoStore from "../user_settings/UserSettingsProtoStore.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import MediaEngineStore from "../../stores/MediaEngineStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import VoiceStateStore from "../../stores/VoiceStateStore.tsx";
import SoundboardStore from "SoundboardStore.tsx";

const require = globalThis.__r;

require = fn;
function hasPermissionToPlaySound(guildId, guild_id) {
  guild_id = undefined;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  let canResult = null == guild_id;
  if (!canResult) {
    canResult = PermissionStore.can(constants.USE_EXTERNAL_SOUNDS, guild_id);
  }
  if (!canResult) {
    canResult = guildId.guildId === state;
  }
  if (!canResult) {
    let guild_id1;
    if (guild_id != null) {
      guild_id1 = guild_id.guild_id;
    }
    canResult = guildId.guildId === guild_id1;
  }
  return canResult;
}
function canUseSoundboardSound(currentUser, sound, channel) {
  let flag = arg3;
  if (arg3 === undefined) {
    flag = true;
  }
  let isNitroPremiumSoundResult = NitroPremiumSoundUtils.isNitroPremiumSound(sound);
  if (isNitroPremiumSoundResult) {
    const result = PremiumUtilsDefault.canUseSoundboardEverywhere(currentUser);
    let tmp5 = !result;
    if (result) {
      tmp5 = !sound.available;
    }
    isNitroPremiumSoundResult = tmp5;
  }
  let tmp6 = !isNitroPremiumSoundResult;
  if (!isNitroPremiumSoundResult) {
    let result1 = PremiumUtilsDefault.canUseSoundboardEverywhere(currentUser);
    if (!result1) {
      let guild_id;
      if (channel != null) {
        guild_id = channel.guild_id;
      }
      result1 = sound.guildId === guild_id;
    }
    if (!result1) {
      result1 = sound.guildId === state;
    }
    if (result1) {
      let guild_id1;
      if (channel != null) {
        guild_id1 = channel.guild_id;
      }
      let canResult = null == guild_id1;
      if (!canResult) {
        canResult = PermissionStore.can(constants.USE_EXTERNAL_SOUNDS, channel);
      }
      if (!canResult) {
        canResult = sound.guildId === state;
      }
      if (!canResult) {
        let guild_id2;
        if (channel != null) {
          guild_id2 = channel.guild_id;
        }
        canResult = sound.guildId === guild_id2;
      }
      result1 = canResult;
    }
    if (result1) {
      let available = !flag;
      if (flag) {
        available = sound.available;
      }
      result1 = available;
    }
    tmp6 = result1;
  }
  return tmp6;
}
function canMakeSound(channel) {
  const muteStates = useMuteStates.getMuteStates({ channel });
  const mute = muteStates.mute;
  let tmp2 = !mute;
  if (!mute) {
    tmp2 = !muteStates.suppress;
  }
  return tmp2;
}
let closure_20 = async function _maybePlayCustomJoinSound(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: "+95" };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          dependencyMap = tmp3;
          closure_1 = tmp2;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          let soundId;
          closure_129_4 = undefined;
          currentUser = currentUser.getCurrentUser();
          closure_129_0 = currentUser;
          const tmp58 = getCurrentVoiceChannelDefault();
          closure_129_1 = tmp58;
          const customJoinSound = require("useCustomJoinSound").getCustomJoinSound(closure_0);
          closure_129_2 = customJoinSound;
          if (null != tmp58) {
            if (!set.has(tmp58.type)) {
              if (null != customJoinSound) {
                if (tmp56Result.canUseCustomCallSounds(currentUser)) {
                  if (tmp59Result.canSelectedVoiceChannelUseSoundboard()) {
                    c3 = 1;
                    c4 = 1;
                    const obj4 = {
                      value: require("SoundboardActionCreators").maybeFetchSoundboardSounds(),
                      done: false,
                    };
                    return obj4;
                  }
                  tmp59Result = require("canChannelUseSoundboard");
                }
                tmp56Result = PremiumUtilsDefault;
              }
            }
          }
          const obj9 = require("useCustomJoinSound");
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        soundId = closure_129_2.soundId;
        if (closure_129_2.guildId === closure_130_12) {
          let soundById = closure_130_11.getSoundById(soundId);
        } else {
          soundById = closure_130_11.getSound(closure_129_2.guildId, soundId);
        }
        closure_129_4 = soundById;
        if (null != closure_129_4) {
          let tmp26 = null;
          if (closure_130_17(closure_129_4, closure_129_1)) {
            tmp26 = null;
            if (closure_130_18(closure_129_0, closure_129_4, closure_129_1, true)) {
              tmp26 = null;
              if (closure_130_19(closure_129_1)) {
                tmp26 = null;
                if (
                  !(function isDeafenedInChannel(getGuildId) {
                    const guildId = getGuildId.getGuildId();
                    voiceState = voiceState.getVoiceState(guildId, id.getId());
                    let isDeafResult = deaf.isDeaf();
                    if (!isDeafResult) {
                      let isVoiceDeafenedResult;
                      if (voiceState != null) {
                        isVoiceDeafenedResult = voiceState.isVoiceDeafened();
                      }
                      isDeafResult = true === isVoiceDeafenedResult;
                    }
                    return isDeafResult;
                  })(closure_129_1)
                ) {
                  (function playCustomJoinSound(sound, id) {
                    closure_1_0(12125).playSoundLocally(id, sound);
                    const obj = closure_1_0(12125);
                    const result = closure_1_0(14705).sendVoiceChannelCustomCallSoundEffect(id, sound, false);
                  })(closure_129_4, closure_129_1.id);
                }
              }
            }
          }
          c4 = 3;
          let obj = { value: tmp26, done: true };
          return obj;
        }
      }
      c4 = 3;
      return { value: "JSON", done: "+95" };
    } catch (tmp38) {
      c4 = tmp;
      throw tmp38;
    }
  }
};
let closure_5 = fn(5154).SILENT_JOIN_LEAVE_CHANNEL_TYPES;
const SoundboardConstants = fn(6812);
({ CUSTOM_CALL_SOUND_GLOBAL_GUILD_ID: closure_12, DEFAULT_SOUND_GUILD_ID: map1 } = SoundboardConstants);
const Constants = fn(1071);
({ Permissions: closure_14, AnalyticEvents: closure_15 } = Constants);
const ExpressionPickerViewType = fn(1230).ExpressionPickerViewType;
const size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/SoundboardUtils.tsx");

export function getAmplitudinalSoundboardVolume() {
  const SoundboardSettings = UserSettings.SoundboardSettings;
  const setting = SoundboardSettings.getSetting();
  let num;
  if (setting != null) {
    num = setting.volume;
  }
  if (num == null) {
    num = 100;
  }
  return num;
}
export { hasPermissionToPlaySound };
export function isLockedNitroPremiumSound(currentUser, available) {
  let isNitroPremiumSoundResult = NitroPremiumSoundUtils.isNitroPremiumSound(available);
  if (isNitroPremiumSoundResult) {
    const result = PremiumUtilsDefault.canUseSoundboardEverywhere(currentUser);
    let tmp6 = !result;
    if (result) {
      tmp6 = !available.available;
    }
    isNitroPremiumSoundResult = tmp6;
  }
  return isNitroPremiumSoundResult;
}
export { canUseSoundboardSound };
export { canMakeSound };
export function playSound(soundId, id, items, arg3) {
  SoundboardActionCreators.playSoundLocally(id, soundId);
  const result = VoiceChannelEffectsActionCreators.sendVoiceChannelSoundboardEffect(id, soundId, false, items, arg3);
  DispatcherDefault.dispatch({ type: "SOUNDBOARD_TRACK_USAGE", soundId: soundId.soundId });
}
export function playEcho(soundId, id, arg2) {
  SoundboardActionCreators.playSoundLocally(id, soundId);
  const result = VoiceChannelEffectsActionCreators.sendVoiceChannelSoundboardEcho(id, soundId, false, arg2);
  DispatcherDefault.dispatch({ type: "SOUNDBOARD_TRACK_USAGE", soundId: soundId.soundId });
}
export function hasSetAnyCustomJoinSound() {
  const guilds = UserSettingsProtoStore.settings.guilds;
  let guilds1;
  if (guilds != null) {
    guilds1 = guilds.guilds;
  }
  if (guilds1 == null) {
    guilds1 = {};
  }
  const values = Object.values(guilds1);
  return values.some((joinSound) => null != joinSound.joinSound);
}
export function maybePlayCustomJoinSound() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function useSoundBoardDismissContentTypes(isSoundboardButtonDisabled) {
  let flag = isSoundboardButtonDisabled.isSoundboardButtonDisabled;
  if (flag === undefined) {
    flag = false;
  }
  items = [UserStore];
  const stateFromStores = useStateFromStores.useStateFromStores(items, () => currentUser.getCurrentUser());
  const items1 = [];
  if (!flag) {
    const guilds = UserSettingsProtoStore.settings.guilds;
    let guilds1;
    if (guilds != null) {
      guilds1 = guilds.guilds;
    }
    if (guilds1 == null) {
      guilds1 = {};
    }
    const _Object = Object;
    const values = Object.values(guilds1);
    if (!values.some((joinSound) => null != joinSound.joinSound)) {
      const result = UserUtils.ageEligibleForPremiumUpsell(stateFromStores);
      const tmpResult = UserUtils;
      if (tmp9) {
        items1.push(dismissible_content.DismissibleContent.CUSTOM_CALL_SOUNDS_PICKER_UPSELL);
      }
      tmp9 = PremiumUtilsDefault.canUseCustomCallSounds(stateFromStores) || result;
    }
  }
  return items1;
}
export function removeCustomJoinSound(guildId, _location) {
  _require = guildId;
  const result = require("UserSettingsProtoActionCreators").updateUserGuildSettings(
    guildId,
    (arg0) => {
      arg0.joinSound = undefined;
      const obj = {
        guildId,
        changeType: SoundboardTypes.AnalyticsChangeType.REMOVED,
        soundType: SoundboardTypes.AnalyticsSoundType.ENTRY,
        location: _location,
      };
      guildId = obj.guildId;
      ({ changeType, soundType, soundSource, location: _location } = obj);
      const obj3 = {
        location_stack: _location,
        guild_id: null,
        change_type: null,
        sound_type: null,
        sound_source: null,
      };
      let num = 0;
      if ("" !== guildId) {
        const _Number = Number;
        num = Number(guildId);
      }
      obj3.guild_id = num;
      obj3.change_type = changeType;
      obj3.sound_type = soundType;
      obj3.sound_source = soundSource;
      AnalyticsUtilsDefault.track(constants2.USER_CUSTOM_CALL_SOUND_SETTING_UPDATED, obj3);
    },
    require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION,
  );
}
export function updateCustomJoinSound(guildId, guildId, location_stack) {
  _require = guildId;
  dependencyMap = location_stack;
  const result = require("UserSettingsProtoActionCreators").updateUserGuildSettings(
    guildId,
    (joinSound) => {
      const AnalyticsSoundSource = SoundboardTypes.AnalyticsSoundSource;
      if (guildId.guildId === state) {
        let CUSTOM = AnalyticsSoundSource.DEFAULT;
        let tmp6 = require;
      } else {
        CUSTOM = AnalyticsSoundSource.CUSTOM;
        tmp6 = require;
      }
      if (null != joinSound.joinSound) {
        let ADDED = tmp6(6814).AnalyticsChangeType.UPDATED;
      } else {
        ADDED = tmp6(6814).AnalyticsChangeType.ADDED;
      }
      joinSound.joinSound = {
        soundId: guildId.soundId,
        guildId: guildId.guildId === state ? application_id : guildId.guildId,
      };
      const obj2 = { location_stack, guild_id: null, change_type: null, sound_type: null, sound_source: null };
      let num = 0;
      if ("" !== closure_0) {
        const _Number = Number;
        num = Number(closure_0);
      }
      obj2.guild_id = num;
      obj2.change_type = ADDED;
      obj2.sound_type = tmp6(6814).AnalyticsSoundType.ENTRY;
      obj2.sound_source = CUSTOM;
      AnalyticsUtilsDefault.track(constants2.USER_CUSTOM_CALL_SOUND_SETTING_UPDATED, obj2);
    },
    require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION,
  );
}
export function trackCustomCallSoundExternallyDeleted(location_stack) {
  AnalyticsUtilsDefault.track(constants2.USER_CUSTOM_CALL_SOUND_SETTING_GUILD_REMOVED, {
    location_stack: location_stack.location,
  });
}
export function trackSoundFavorited(location) {
  ({ sound, section } = location);
  const obj2 = {
    location: location.location,
    expression_type: ExpressionPickerViewType.SOUNDBOARD,
    expression_id: sound.soundId,
    expression_name: sound.name,
    expression_guild_id: sound.guildId,
    expression_picker_section: null,
  };
  let tmp3;
  if (null != section) {
    tmp3 = getSoundboardSectionKindDefault(section);
  }
  obj2.expression_picker_section = tmp3;
  AppAnalyticsUtilsDefault.trackWithMetadata(constants2.EXPRESSION_FAVORITED, obj2);
}
