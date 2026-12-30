// discord_app/modules/conjure/shared/ConjureUtils.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import ConjureGuildExperiment from "../experiments/ConjureGuildExperiment.tsx";
import useAppChannelApplication from "../../app_channels/useAppChannelApplication.tsx";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import GuildChannelStore_mod from "../../../stores/GuildChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import SelectedGuildStore from "../../../stores/SelectedGuildStore.tsx";

require = fn;
function conjureChannelAppId(channel) {
  let type;
  if (channel != null) {
    type = channel.type;
  }
  let tmp2 = null;
  if (type === ChannelTypes.GUILD_APP) {
    application_id = channel.application_id;
    if (application_id == null) {
      application_id = null;
    }
    tmp2 = application_id;
  }
  return tmp2;
}
let GuildChannelStore = fn(5329);
({ GUILD_SELECTABLE_CHANNELS_KEY: c3, GUILD_VOCAL_CHANNELS_KEY: closure_4 } = GuildChannelStore);
let GuildChannelStore = GuildChannelStore_mod;
const Constants = fn(1071);
({ Permissions: closure_9, ChannelTypes } = Constants);
const NULL_STRING_CHANNEL_ID = Constants.NULL_STRING_CHANNEL_ID;
let items = [,];
({ GUILD_DIRECTORY: arr[0], GUILD_STORE: arr[1] } = ChannelTypes);
const set = new Set(items);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/shared/ConjureUtils.tsx");

export function conjureSettingsGuildId(project, arg1) {
  let tmp = null;
  if (null != project) {
    tmp = null;
    if ("guild" === project.install_scope) {
      let preview_guild_id = null;
      if (arg1) {
        preview_guild_id = project.preview_guild_id;
      }
      if (preview_guild_id == null) {
        preview_guild_id = project.guild_id;
      }
      if (preview_guild_id == null) {
        preview_guild_id = null;
      }
      tmp = preview_guild_id;
    }
  }
  return tmp;
}
export function conjureSettingChannels(channels, channel_filter) {
  if ("category" === channel_filter) {
    const _Set = Set;
    items = [];
    HermesBuiltin.arraySpread(channels[closure_4], HermesBuiltin.arraySpread(channels[closure_3], 0));
    const mapped = items.map((channel) => channel.channel.parent_id);
    let items1 = channels[ChannelTypes.GUILD_CATEGORY];
    if (items1 == null) {
      items1 = [];
    }
    const mapped1 = items1.map((channel) => channel.channel);
    return mapped1.filter((id) => {
      let tmp = id.id !== NULL_STRING_CHANNEL_ID;
      if (tmp) {
        let hasItem = set.has(id.id);
        if (!hasItem) {
          hasItem = PermissionStore.can(constants.VIEW_CHANNEL, id);
        }
        tmp = hasItem;
      }
      return tmp;
    });
  } else {
    if ("voice" === channel_filter) {
      let items2 = [];
    } else {
      items2 = channels[closure_3];
    }
    const items3 = [];
    const arraySpreadResult3 = HermesBuiltin.arraySpread(items2, 0);
    if ("text" === channel_filter) {
      let items4 = [];
    } else {
      items4 = channels[closure_4];
    }
    HermesBuiltin.arraySpread(items4, arraySpreadResult3);
    const mapped2 = items3.map((channel) => channel.channel);
    return mapped2.filter((type) => !set.has(type.type));
  }
}
export function getConjureProjectAccessSettings(arg0) {
  return {
    isPublic: arg0 & ConjureProjectTypes.ConjureProjectFlags.PUBLIC,
    isGuildCollaboration: arg0 & ConjureProjectTypes.ConjureProjectFlags.GUILD_COLLABORATION,
  };
}
export { conjureChannelAppId };
export function isConjureProjectInGuild(guild_id, arg1) {
  let tmp = null != guild_id;
  if (tmp) {
    let tmp3 = guild_id.guild_id === arg1 || guild_id.preview_guild_id === arg1;
    if (!tmp3) {
      tmp3 = null == guild_id.guild_id && null == guild_id.preview_guild_id;
      const tmp4 = null == guild_id.guild_id && null == guild_id.preview_guild_id;
    }
    tmp = tmp3;
  }
  return tmp;
}
export function findConjureChannelId(guild_id, application_id) {
  for (const item10012 of tmp) {
    let channel = item10012.channel;
    if (conjureChannelAppId(channel) === arg1) {
      obj.return();
      return channel.id;
    }
  }
  return null;
}
export function isConjureGuildEligible(guildId, location) {
  return ConjureGuildExperiment.isConjureGuildEnabled({ guildId: guildId.id, location });
}
export function eligibleConjureGuilds(arr, arg1) {
  closure_0 = arg1;
  const found = arr.filter((guildId) =>
    ConjureGuildExperiment.isConjureGuildEnabled({ guildId: guildId.id, location: _location }),
  );
  return found.sort((id, id2) => {
    let num = -1;
    if (id.id >= id2.id) {
      let num2 = 0;
      if (id.id > id2.id) {
        num2 = 1;
      }
      num = num2;
    }
    return num;
  });
}
export function hasEligibleConjureGuild(guildsArray, useIsOwnedConjureApplication) {
  const _location = useIsOwnedConjureApplication;
  return guildsArray.some((guildId) =>
    ConjureGuildExperiment.isConjureGuildEnabled({ guildId: guildId.id, location: _location }),
  );
}
export function resolveConjureWorkspaceGuildId(ConjureChatStore) {
  const guildId = SelectedGuildStore.getGuildId();
  let guild = null;
  if (null != guildId) {
    guild = GuildStore.getGuild(guildId);
  }
  if (null != guild) {
    const obj2 = { guildId: guild.id, location: ConjureChatStore };
    if (obj.isConjureGuildEnabled(obj2)) {
      let id = guild.id;
    }
    return id;
  }
  const guildsArray = GuildStore.getGuildsArray();
  _require = ConjureChatStore;
  const found = guildsArray.filter((guildId) =>
    ConjureGuildExperiment.isConjureGuildEnabled({ guildId: guildId.id, location: _location }),
  );
  id = undefined;
  const first = found.sort((id, id2) => {
    let num = -1;
    if (id.id >= id2.id) {
      let num2 = 0;
      if (id.id > id2.id) {
        num2 = 1;
      }
      num = num2;
    }
    return num;
  })[0];
  if (first != null) {
    id = first.id;
  }
  if (id == null) {
    id = null;
  }
}
export function canAccessConjure(guild, getChannelIdForGuildTransition) {
  return ConjureGuildExperiment.isConjureGuildEnabled({ guildId: guild.id, location: getChannelIdForGuildTransition });
}
export function canStartConjureProject(guild, ConjureRemix) {
  let result =
    PermissionStore.can(constants.MANAGE_CHANNELS, guild) && PermissionStore.can(constants.MANAGE_GUILD, guild);
  if (result) {
    const obj3 = { guildId: guild.id, location: ConjureRemix };
    result = ConjureGuildExperiment.isConjureGuildEnabled(obj3);
  }
  return result;
}
export function isConjureChannelCandidate(channel, ActivitySounds) {
  let type;
  if (channel != null) {
    type = channel.type;
  }
  let tmp3 = null;
  if (type === ChannelTypes.GUILD_APP) {
    application_id = channel.application_id;
    if (application_id == null) {
      application_id = null;
    }
    tmp3 = application_id;
  }
  let application = null;
  if (null != tmp3) {
    application = null;
    if (ApplicationStore.isHydrated(tmp3)) {
      application = ApplicationStore.getApplication(tmp3);
    }
  }
  let type1;
  if (channel != null) {
    type1 = channel.type;
  }
  let result = type1 === ChannelTypes.GUILD_APP;
  if (result) {
    let conjureProjectId;
    if (application != null) {
      conjureProjectId = application.conjureProjectId;
    }
    result = null != conjureProjectId;
  }
  if (result) {
    let guild_id;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    const obj3 = { guildId: guild_id, location: ActivitySounds };
    result = ConjureGuildExperiment.isConjureGuildEnabled(obj3);
  }
  return result;
}
export function useIsConjureChannelCandidate(channel, AppChannel) {
  const appChannelApplication = useAppChannelApplication.useAppChannelApplication(channel);
  let guild_id;
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  let type;
  const isConjureGuildEnabled = ConjureGuildExperiment.useIsConjureGuildEnabled({
    guildId: guild_id,
    location: AppChannel,
  });
  if (channel != null) {
    type = channel.type;
  }
  if (type === ChannelTypes.DM) {
    let conjureProjectId;
    if (appChannelApplication != null) {
      conjureProjectId = appChannelApplication.conjureProjectId;
    }
    let tmp7 = null != conjureProjectId;
  } else {
    let type1;
    if (channel != null) {
      type1 = channel.type;
    }
    tmp7 = type1 === tmp5.GUILD_APP;
    if (tmp7) {
      let conjureProjectId1;
      if (appChannelApplication != null) {
        conjureProjectId1 = appChannelApplication.conjureProjectId;
      }
      tmp7 = null != conjureProjectId1;
    }
    if (tmp7) {
      tmp7 = isConjureGuildEnabled;
    }
  }
  return tmp7;
}
