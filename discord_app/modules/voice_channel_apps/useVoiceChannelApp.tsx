// discord_app/modules/voice_channel_apps/useVoiceChannelApp.tsx
import ConjureGuildExperiment from "../conjure/experiments/ConjureGuildExperiment.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";

const require = globalThis.__r;

require = fn;
const Constants = fn(1071);
({ ChannelTypes: c3, Permissions: closure_4 } = Constants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_channel_apps/useVoiceChannelApp.tsx");

export function useIsVoiceChannelAppEnabled(guild_id) {
  guild_id = undefined;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  let type;
  const isConjureGuildEnabled = ConjureGuildExperiment.useIsConjureGuildEnabled({
    guildId: guild_id,
    location: "VoiceChannelApp",
  });
  if (guild_id != null) {
    type = guild_id.type;
  }
  return type === constants.GUILD_VOICE && isConjureGuildEnabled;
}
export function useVoiceChannelApplicationId(guild_id) {
  guild_id = undefined;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  let type;
  const isConjureGuildEnabled = ConjureGuildExperiment.useIsConjureGuildEnabled({
    guildId: guild_id,
    location: "VoiceChannelApp",
  });
  if (guild_id != null) {
    type = guild_id.type;
  }
  let tmp5 = null;
  if (tmp4) {
    application_id = undefined;
    if (guild_id != null) {
      application_id = guild_id.application_id;
    }
    if (application_id == null) {
      application_id = null;
    }
    tmp5 = application_id;
  }
  return tmp5;
}
export function useCanConfigureVoiceChannelApp(channel) {
  _require = channel;
  let guild_id;
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  let type;
  const isConjureGuildEnabled = require("ConjureGuildExperiment").useIsConjureGuildEnabled({
    guildId: guild_id,
    location: "VoiceChannelApp",
  });
  if (channel != null) {
    type = channel.type;
  }
  let stateFromStores = type === constants.GUILD_VOICE && isConjureGuildEnabled;
  const obj = require("ConjureGuildExperiment");
  items = [PermissionStore];
  if (stateFromStores) {
    stateFromStores = tmpResult.useStateFromStores(items, () => {
      let canResult = null != closure_0;
      if (canResult) {
        canResult = PermissionStore.can(constants2.MANAGE_CHANNELS, tmp);
      }
      return canResult;
    });
  }
  return stateFromStores;
}
