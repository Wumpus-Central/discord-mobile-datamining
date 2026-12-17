// discord_app/stores/GuildChannelStore.tsx
import initializeDefault from "../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../Dispatcher.tsx";
import BigFlagUtilsAll from "../../discord_common/js/shared/utils/BigFlagUtils.tsx";
import PseudoGuildLookup from "../modules/pseudo_guilds/PseudoGuildLookup.tsx";
import PermissionUtilsAll from "../utils/PermissionUtils.tsx";
import useChannelName from "../modules/channel/useChannelName.tsx";
import GatedChannelStore from "../modules/channel/GatedChannelStore.tsx";
import AuthenticationStore from "AuthenticationStore.tsx";
import ChannelStore from "ChannelStore.tsx";
import GuildMemberStore from "GuildMemberStore.tsx";
import GuildStore from "GuildStore.tsx";
import PermissionStore from "PermissionStore.tsx";
import RelationshipStore from "RelationshipStore.tsx";
import UserStore from "UserStore.tsx";

require = fn;
function comparator(comparator, comparator2) {
  return comparator.comparator - comparator2.comparator;
}
function resetAllGuildChannels() {
  closure_21 = {};
  closure_25 = {};
  closure_22 = {};
  closure_23 = {};
  if (null != c20) {
    rebuildGuildChannels(c20);
  }
}
function rebuildGuildChannels(guildId) {
  obj = { id: guildId };
  obj[SELECTABLE] = [];
  obj[VOCAL] = [];
  items = [obj];
  obj[ChannelTypes.GUILD_CATEGORY] = items;
  obj.count = 0;
  closure_21[guildId] = obj;
  dependencyMap[guildId] = [];
  const id = obj.id;
  const reservedPseudoGuild = obj(5187).getReservedPseudoGuild(id);
  if (null != reservedPseudoGuild) {
    let tmp8 = (function getChannelsForPseudoGuild(reservedPseudoGuild) {
      obj = {};
      const availability = reservedPseudoGuild.availability;
      if (availability.isAvailable()) {
        const channels = reservedPseudoGuild.channels;
        const channelRecords = channels.getChannelRecords((arg0) => channel.getChannel(arg0));
        for (const item10013 of channelRecords) {
          let obj2 = { channel: item10013, comparator: item10013.position };
          obj[item10013.id] = obj2;
          continue;
        }
        return obj;
      } else {
        return obj;
      }
    })(reservedPseudoGuild);
  } else {
    obj3 = {};
    const mutableGuildChannelsForGuild = ChannelStore.getMutableGuildChannelsForGuild(id);
    tmp8 = obj3;
    const keys = Object.keys();
    if (keys !== undefined) {
      tmp8 = obj3;
      while (keys[tmp] !== undefined) {
        let obj7 = {
          channel: mutableGuildChannelsForGuild[tmp10],
          comparator: mutableGuildChannelsForGuild[tmp10].position,
        };
        obj3[tmp10] = obj7;
        continue;
      }
    }
  }
  let obj2 = obj(5187);
  const item = id(12).forEach(tmp8, (channel) => {
    channel = channel.channel;
    obj.count = obj.count + 1;
    let type = channel.type;
    if (hasOwnProperty(type)) {
      type = SELECTABLE;
    } else if (metroImportDefault(type)) {
      type = VOCAL;
    }
    if (channel.type === ChannelTypes.GUILD_DIRECTORY) {
      if (null == dependencyMap[id]) {
        dependencyMap[id] = [];
      }
      dependencyMap[id].push(channel);
    }
    if (null != obj[type]) {
      obj[type].push(channel);
    }
  });
  const sorted = obj[SELECTABLE].sort(comparator);
  const sorted1 = obj[VOCAL].sort(comparator);
  const sorted2 = obj[ChannelTypes.GUILD_CATEGORY].sort(comparator);
  const obj8 = {};
  closure_22[obj.id] = obj8;
  closure_129_0 = obj8;
  closure_129_1 = {};
  const item1 = obj[SELECTABLE].forEach((channel) => {
    channel = channel.channel;
    obj = useChannelName;
    const channelName = obj.computeChannelName(channel, UserStore, RelationshipStore);
    hasOwnProperty = Object.prototype.hasOwnProperty;
    const call = hasOwnProperty.call;
    let tmp3 = null;
    if (typeof call === "unknown" ? hasOwnProperty(channelName) : call(id, channelName)) {
      tmp3 = id[channelName];
    }
    if (null == tmp3) {
      id[channelName] = 1;
      let sum = channelName;
    } else {
      id[channelName] = tmp3 + 1;
      const _HermesInternal = HermesInternal;
      sum = channelName + "~" + tmp3;
    }
    obj[channel.id] = { id: channel.id, name: sum };
  });
  if (
    (function calculateGuildHasElevatedPermissions(currentUser, guildId) {
      guild = guild.getGuild(guildId);
      if (null != guild) {
        if (hasElevatedPermissions(currentUser, guild)) {
          return true;
        }
      }
      let tmp3 = dependencyMap[guildId];
      if (null == tmp3) {
        tmp3 = rebuildGuildChannels(guildId);
      }
      obj = tmp3[SELECTABLE][Symbol.iterator]();
      while (obj !== undefined) {
        if (hasElevatedPermissions(currentUser, tmp6.channel)) {
          obj.return();
          let flag = true;
          return true;
        }
      }
      for (const item10033 of tmp5) {
        if (hasElevatedPermissions(arg0, item10033.channel)) {
          obj2.return();
          let flag2 = true;
          return true;
        }
      }
      return false;
    })(UserStore.getCurrentUser(), guildId)
  ) {
    tmp16[guildId] = true;
  } else {
    delete tmp2[tmp3];
  }
  return obj;
}
function handleGuildUpdates(guild) {
  const id = guild.guild.id;
  if (null == id) {
    return false;
  } else {
    closure_21[id] = undefined;
    if (c20 === id) {
      rebuildGuildChannels(id);
    }
  }
}
function handleChannelUpdate(channel) {
  const guild_id = channel.channel.guild_id;
  if (null == guild_id) {
    return false;
  } else {
    closure_21[guild_id] = undefined;
    if (guild_id === c20) {
      rebuildGuildChannels(guild_id);
    }
  }
}
function handleGuildRoleUpdate(guildId) {
  guildId = guildId.guildId;
  closure_21[guildId] = undefined;
  if (guildId === c20) {
    rebuildGuildChannels(guildId);
  }
}
function hasElevatedPermissions(user, context) {
  obj = BigFlagUtilsAll;
  return obj.hasAny(PermissionUtilsAll.computePermissions({ user, context, checkElevated: false }), closure_1_17);
}
function handlePseudoGuildsUpdate() {
  const pseudoGuilds = PseudoGuildLookup.getPseudoGuilds();
  while (tmp2 !== undefined) {
    let tmp5 = rebuildGuildChannels(tmp3.identity.id);
    continue;
  }
  tmp2 = pseudoGuilds[Symbol.iterator]();
}
const ChannelRecord = fn(5170);
({
  isGuildSelectableChannelType: hasOwnProperty,
  GUILD_NON_CATEGORY_CHANNEL_TYPES: closure_6,
  isGuildVocalChannelType: metroImportDefault,
  createChannelRecord,
} = ChannelRecord);
const Constants = fn(1071);
const ChannelTypes = Constants.ChannelTypes;
({ Permissions: closure_16, ElevatedPermissions: closure_17 } = Constants);
const SELECTABLE = "SELECTABLE";
const VOCAL = "VOCAL";
let c20 = null;
const dependencyMap = {};
let closure_22 = {};
let closure_23 = {};
let channelId = null;
let closure_25 = {};
let obj = {
  comparator: -1,
  channel: createChannelRecord({
    id: Constants.NULL_STRING_CHANNEL_ID,
    type: ChannelTypes.GUILD_CATEGORY,
    name: "Uncategorized",
  }),
};
let obj3 = { id: Constants.NULL_STRING_GUILD_ID, SELECTABLE: [], VOCAL: [] };
let items = [obj];
obj3[ChannelTypes.GUILD_CATEGORY] = items;
obj3.count = 0;
let closure_28 = [];
let closure_29 = {};
const Store = initializeDefault.Store;
class GuildChannelStore extends Store {}
const prototype = GuildChannelStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(
    AuthenticationStore,
    ChannelStore,
    GatedChannelStore,
    GuildMemberStore,
    GuildStore,
    PermissionStore,
    UserStore,
  );
  this.syncWith(PseudoGuildLookup.getPseudoGuildStores(), handlePseudoGuildsUpdate);
};
prototype["getAllGuilds"] = function getAllGuilds() {
  return closure_21;
};
prototype["getChannels"] = function getChannels(guildId) {
  if (null != guildId) {
    let tmp3 = dependencyMap[guildId];
    if (null == tmp3) {
      tmp3 = rebuildGuildChannels(guildId);
    }
    let tmp = tmp3;
  } else {
    tmp = obj3;
  }
  return tmp;
};
prototype["getFirstChannelOfType"] = function getFirstChannelOfType(arg0, arg1, arg2) {
  const found = this.getChannels(arg0)[arg2].find(arg1);
  let channel = null;
  if (null != found) {
    channel = found.channel;
  }
  return channel;
};
prototype["getFirstChannel"] = function getFirstChannel(id, arg1) {
  if (flag === undefined) {
    flag = false;
  }
  const self = this;
  let firstChannelOfType = this.getFirstChannelOfType(id, arg1, SELECTABLE);
  if (firstChannelOfType == null) {
    let firstChannelOfType1 = null;
    if (flag) {
      firstChannelOfType1 = self.getFirstChannelOfType(id, arg1, VOCAL);
    }
    firstChannelOfType = firstChannelOfType1;
  }
  return firstChannelOfType;
};
prototype["getDefaultChannel"] = function getDefaultChannel(id) {
  if (flag === undefined) {
    flag = false;
  }
  let VIEW_CHANNEL = CREATE_INSTANT_INVITE;
  if (CREATE_INSTANT_INVITE === undefined) {
    VIEW_CHANNEL = constants.VIEW_CHANNEL;
  }
  return this.getFirstChannel(id, (channel) => PermissionStore.can(VIEW_CHANNEL, channel.channel), flag);
};
prototype["getSFWDefaultChannel"] = function getSFWDefaultChannel(id) {
  if (flag === undefined) {
    flag = false;
  }
  let VIEW_CHANNEL = arg2;
  if (arg2 === undefined) {
    VIEW_CHANNEL = constants.VIEW_CHANNEL;
  }
  return this.getFirstChannel(
    id,
    (channel) => PermissionStore.can(VIEW_CHANNEL, channel.channel) && !channel.channel.nsfw,
    flag,
  );
};
prototype["getSelectableChannelIds"] = function getSelectableChannelIds(guildId) {
  return this.getChannels(guildId)[SELECTABLE].map((channel) => channel.channel.id);
};
prototype["getSelectableChannels"] = function getSelectableChannels(id) {
  return this.getChannels(id)[SELECTABLE];
};
prototype["getVocalChannelIds"] = function getVocalChannelIds(set) {
  return this.getChannels(set)[VOCAL].map((channel) => channel.channel.id);
};
prototype["getDirectoryChannelIds"] = function getDirectoryChannelIds(guildId) {
  let mapped;
  if (closure_25[guildId] != null) {
    mapped = arr.map((channel) => channel.channel.id);
  }
  if (mapped == null) {
    mapped = closure_28;
  }
  return mapped;
};
prototype["hasSelectableChannel"] = function hasSelectableChannel(guildId, arg1) {
  const selectableChannelIds = this.getSelectableChannelIds(guildId);
  return selectableChannelIds.includes(arg1);
};
prototype["hasElevatedPermissions"] = function hasElevatedPermissions(arg0) {
  return closure_23[arg0] || false;
};
prototype["hasChannels"] = function hasChannels(arg0) {
  return this.getChannels(arg0).count > 0;
};
prototype["hasCategories"] = function hasCategories(guild_id) {
  return this.getChannels(guild_id)[ChannelTypes.GUILD_CATEGORY].length > 1;
};
prototype["getTextChannelNameDisambiguations"] = function getTextChannelNameDisambiguations(guildId) {
  if (null != guildId) {
    let tmp3 = closure_22[guildId];
    if (tmp3 == null) {
      tmp3 = closure_29;
    }
    let tmp = tmp3;
  } else {
    tmp = closure_29;
  }
  return tmp;
};
GuildChannelStore.displayName = "GuildChannelStore";
const guildChannelStore = new GuildChannelStore(DispatcherDefault, {
  BACKGROUND_SYNC: resetAllGuildChannels,
  CHANNEL_SELECT: function handleChannelSelect(guildId) {
    guildId = guildId.guildId;
    let tmp = guildId;
    if (guildId == null) {
      tmp = null;
    }
    c20 = tmp;
    let tmp2 = null != guildId;
    if (tmp2) {
      if (null == dependencyMap[guildId]) {
        rebuildGuildChannels(guildId);
      }
      tmp2 = tmp4;
    }
    return tmp2;
  },
  CONNECTION_OPEN: resetAllGuildChannels,
  OVERLAY_INITIALIZE: resetAllGuildChannels,
  CACHE_LOADED_LAZY: resetAllGuildChannels,
  GUILD_CREATE: handleGuildUpdates,
  GUILD_UPDATE: handleGuildUpdates,
  GUILD_DELETE: function handleGuildDelete(arg0) {
    delete tmp3[tmp2];
    delete tmp3[tmp2];
    delete tmp3[tmp2];
    delete tmp[tmp2];
    return true;
  },
  GUILD_MEMBER_UPDATE: function handleGuildMemberUpdate(guildId) {
    guildId = guildId.guildId;
    if (AuthenticationStore.getId() !== guildId.user.id) {
      return false;
    } else {
      closure_21[guildId] = undefined;
      if (guildId === c20) {
        rebuildGuildChannels(guildId);
      }
    }
  },
  CHANNEL_CREATE: handleChannelUpdate,
  CHANNEL_DELETE: handleChannelUpdate,
  CHANNEL_UPDATES: function handleChannelUpdates(arg0) {
    let flag = false;
    const iter = arg0.channels[Symbol.iterator]();
    while (iter !== undefined) {
      let guild_id = iter.next().guild_id;
      let tmp = guild_id;
      if (null != guild_id) {
        closure_21[tmp] = undefined;
        flag = true;
        if (c20 === tmp) {
          let tmp7 = rebuildGuildChannels(tmp);
        }
      }
      continue;
    }
    return flag;
  },
  GUILD_ROLE_CREATE: handleGuildRoleUpdate,
  GUILD_ROLE_UPDATE: handleGuildRoleUpdate,
  GUILD_ROLE_DELETE: handleGuildRoleUpdate,
  IMPERSONATE_UPDATE: handleGuildRoleUpdate,
  IMPERSONATE_STOP: handleGuildRoleUpdate,
  VOICE_CHANNEL_SELECT: function handleVoiceChannelSelect(channelId) {
    channelId = channelId.channelId;
    if (null == channelId) {
      if (null != channelId) {
        const channel = ChannelStore.getChannel(channelId);
        channelId = null;
        let guildId;
        if (channel != null) {
          guildId = channel.getGuildId();
        }
        if (guildId == null) {
          guildId = null;
        }
        let flag2 = null != guildId;
        if (flag2) {
          closure_21[guildId] = undefined;
          flag2 = true;
          if (guildId === c20) {
            rebuildGuildChannels(guildId);
            flag2 = true;
          }
        }
        let flag = flag2;
      }
      return flag;
    }
    const channel1 = ChannelStore.getChannel(channelId);
    let guildId1;
    if (channel1 != null) {
      guildId1 = channel1.getGuildId();
    }
    if (guildId1 == null) {
      guildId1 = null;
    }
    flag = null != guildId1;
    if (flag) {
      closure_21[guildId1] = undefined;
      flag = true;
      if (guildId1 === c20) {
        rebuildGuildChannels(guildId1);
        flag = true;
      }
    }
  },
  VOICE_CHANNEL_STATUS_UPDATE: function handleVoiceChannelStatusUpdate(id) {
    const basicChannel = ChannelStore.getBasicChannel(id.id);
    if (tmp2) {
      rebuildGuildChannels(basicChannel.guild_id);
    }
    tmp2 = null != basicChannel && null != basicChannel.guild_id;
  },
  VOICE_STATE_UPDATES: function handleVoiceStateUpdates(voiceStates) {
    voiceStates = voiceStates.voiceStates;
    return voiceStates.reduce((acc, channelId) => {
      channelId = channelId.channelId;
      let tmp = acc;
      if (sessionId.getSessionId() === channelId.sessionId) {
        channel = channel.getChannel(channelId);
        let guildId;
        if (channel != null) {
          guildId = channel.getGuildId();
        }
        if (guildId == null) {
          guildId = null;
        }
        let flag = null != guildId;
        if (flag) {
          dependencyMap[guildId] = undefined;
          flag = true;
          if (guildId === closure_1_20) {
            rebuildGuildChannels(guildId);
            flag = true;
          }
        }
        if (!flag) {
          flag = acc;
        }
        tmp = flag;
      }
      return tmp;
    }, false);
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("stores/GuildChannelStore.tsx");

export default guildChannelStore;
export const GUILD_SELECTABLE_CHANNELS_KEY = "SELECTABLE";
export const GUILD_VOCAL_CHANNELS_KEY = "VOCAL";
