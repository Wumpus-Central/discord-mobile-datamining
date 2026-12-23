// discord_app/stores/GuildSubscriptionsStore.tsx
import initializeDefault from "../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../Dispatcher.tsx";
import PseudoGuildLookup from "../modules/pseudo_guilds/PseudoGuildLookup.tsx";
import GuildSubscriptionsDefault from "../lib/guild/GuildSubscriptions.tsx";
import _slicedToArray from "../../_runtime/metro/00032__.js";
import ExperimentStore from "../modules/experiments/ExperimentStore.tsx";
import LurkingStore from "../modules/lurker_mode/LurkingStore.tsx";
import SpotifyStore from "../modules/spotify/SpotifyStore.tsx";
import AuthenticationStore from "AuthenticationStore.tsx";
import ChannelSectionStore from "ChannelSectionStore.tsx";
import ChannelStore from "ChannelStore.tsx";
import GuildAvailabilityStore from "GuildAvailabilityStore.tsx";
import GuildMemberStore from "GuildMemberStore.tsx";
import GuildStore from "GuildStore.tsx";
import RTCConnectionStore from "RTCConnectionStore.tsx";
import RelationshipStore from "RelationshipStore.tsx";
import SelectedChannelStore from "SelectedChannelStore.tsx";
import SelectedGuildStore from "SelectedGuildStore.tsx";

require = fn;
function getAdditionalGuildSubscriptions(guildId) {
  const pseudoGuild = PseudoGuildLookup.getPseudoGuild(guildId);
  let extraGuildIds;
  if (pseudoGuild != null) {
    const subscriptions = pseudoGuild.subscriptions;
    if (subscriptions != null) {
      extraGuildIds = subscriptions.getExtraGuildIds();
    }
  }
  if (extraGuildIds == null) {
    extraGuildIds = [];
  }
  return extraGuildIds;
}
function subscribe(id, arg1) {
  for (const item10008 of tmp) {
    let subscribeToGuildResult = closure_20.subscribeToGuild(item10008);
    continue;
  }
  const tmp = getAdditionalGuildSubscriptions(id);
  let tmp4 = id;
  if (obj.isPseudoGuildViewId(id)) {
    tmp4 = id;
    if (null != arg1) {
      const channel = ChannelStore.getChannel(arg1);
      let guildId;
      if (channel != null) {
        guildId = channel.getGuildId();
      }
      if (guildId == null) {
        guildId = id;
      }
      tmp4 = guildId;
    }
  }
  closure_20.subscribeToGuild(tmp4);
  return false;
}
function handleConnectionOpenOrResumed(type) {
  let obj4;
  set = undefined;
  dependencyMap = undefined;
  if ("CONNECTION_OPEN" === type.type) {
    closure_129_0 = true;
    closure_129_1 = false;
    const obj2 = {};
    closure_129_2 = obj2;
    const guildId = SelectedGuildStore.getGuildId();
    const pseudoGuild = obj4(5270).getPseudoGuild(guildId);
    let extraGuildIds;
    if (pseudoGuild != null) {
      const subscriptions = pseudoGuild.subscriptions;
      if (subscriptions != null) {
        extraGuildIds = subscriptions.getExtraGuildIds();
      }
    }
    if (extraGuildIds == null) {
      extraGuildIds = [];
    }
    closure_129_3 = extraGuildIds;
    const item = closure_20.forEach((item) => {
      let hasItem = extraGuildIds.includes(item);
      if (!hasItem) {
        hasItem = item === SelectedGuildStore.getGuildId();
      }
      if (!hasItem) {
        hasItem = item === RTCConnectionStore.getGuildId();
      }
      if (!hasItem) {
        const channel = ChannelStore.getChannel(SelectedChannelStore.getChannelId());
        let guildId;
        if (channel != null) {
          guildId = channel.getGuildId();
        }
        hasItem = item === guildId;
      }
      if (!hasItem) {
        let tmp10 = null != obj;
        if (tmp10) {
          tmp10 = obj.guildId === item;
        }
        hasItem = tmp10;
      }
      if (!hasItem) {
        closure_20.clearWithoutFlushing(item, c0);
        if (c1) {
          obj[item] = closure_20.get(item);
        }
      }
    });
    const obj9 = obj4(5270);
    const tmp3 = set;
    if (!obj.isEmpty(obj2)) {
      const obj3 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions: obj2 };
      tmp3(572).dispatch(obj3);
      const tmp3Result = tmp3(572);
    }
    obj = set(12);
  }
  const guildId1 = SelectedGuildStore.getGuildId();
  if (null != guildId1) {
    subscribe(guildId1, SelectedChannelStore.getChannelId(guildId1));
  }
  obj4 = {};
  set = new Set(LurkingStore.lurkingGuildIds());
  dependencyMap = LurkingStore.mostRecentLurkedGuildId();
  const item1 = closure_20.forEach((item) => {
    if (null == GuildStore.getGuild(item)) {
      closure_20.clearWithoutFlushing(item, true);
    } else {
      let hasItem = set.has(item);
      if (hasItem) {
        hasItem = item !== closure_2;
      }
      if (!hasItem) {
        obj4[item] = closure_20.get(item);
      }
    }
  });
  if (!obj5.isEmpty(obj4)) {
    const obj6 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions: obj4 };
    tmp11(572).dispatch(obj6);
    const tmp11Result = tmp11(572);
  }
  obj5 = set(12);
  tmp11 = set;
}
function handleChannelSelect(guildId) {
  guildId = guildId.guildId;
  const isUnavailableResult = GuildAvailabilityStore.isUnavailable(guildId);
  let flag = !isUnavailableResult;
  if (!isUnavailableResult) {
    subscribe(guildId, guildId.channelId);
    flag = false;
  }
  return flag;
}
function resubscribe() {
  const guildId = SelectedGuildStore.getGuildId();
  subscribe(guildId, SelectedChannelStore.getChannelId());
  return false;
}
function handlePseudoGuildsUpdate() {
  const reservedPseudoGuild = PseudoGuildLookup.getReservedPseudoGuild(SelectedGuildStore.getGuildId());
  let subscriptions;
  if (reservedPseudoGuild != null) {
    subscriptions = reservedPseudoGuild.subscriptions;
  }
  let flag = null != subscriptions;
  if (flag) {
    const guildId = SelectedGuildStore.getGuildId();
    subscribe(guildId, SelectedChannelStore.getChannelId());
    flag = false;
  }
  return flag;
}
function handleSpotifyUpdate() {
  const syncingWith = SpotifyStore.getSyncingWith();
  if (null == syncingWith) {
    if (null != obj) {
      closure_20.unsubscribeUser(obj.guildId, obj.userId);
      obj = null;
    }
  } else {
    const userId = syncingWith.userId;
    if (null != obj) {
      if (obj.userId === userId) {
        return false;
      }
    }
    if (RelationshipStore.isFriend(userId)) {
      return false;
    } else {
      const memberOfResult = GuildMemberStore.memberOf(userId);
      if (0 === memberOfResult.length) {
        return false;
      } else {
        const first = _slicedToArray(memberOfResult, 1)[0];
        obj = { guildId: first, userId };
        closure_20.subscribeUser(first, userId);
      }
    }
  }
  return false;
}
const EVERYONE_CHANNEL_ID = fn(7971).EVERYONE_CHANNEL_ID;
const Constants = fn(1071);
({ ChannelSections, ChannelTypes: closure_19 } = Constants);
let closure_20 = new GuildSubscriptionsDefault((subscriptions) => {
  for (const key10004 in arg0) {
    let isUnavailableResult = null != GuildStore.getGuild(key10004);
    if (!isUnavailableResult) {
      isUnavailableResult = GuildAvailabilityStore.isUnavailable(key10004);
    }
    if (isUnavailableResult) {
      continue;
    } else {
      delete tmp[tmp2];
      continue;
    }
    continue;
  }
  DispatcherDefault.dispatch({ type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions });
  const obj2 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions };
});
const Store = initializeDefault.Store;
class GuildSubscriptionsStore extends Store {}
const prototype = GuildSubscriptionsStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(
    AuthenticationStore,
    ChannelSectionStore,
    ChannelStore,
    ExperimentStore,
    GuildAvailabilityStore,
    GuildMemberStore,
    GuildStore,
    LurkingStore,
    RTCConnectionStore,
    RelationshipStore,
    SelectedChannelStore,
    SelectedGuildStore,
    SpotifyStore,
  );
  items = [SpotifyStore];
  this.syncWith(items, handleSpotifyUpdate);
  const items1 = [ChannelSectionStore];
  this.syncWith(items1, resubscribe);
  this.syncWith(PseudoGuildLookup.getPseudoGuildStores(), handlePseudoGuildsUpdate);
};
prototype["getSubscribedThreadIds"] = function getSubscribedThreadIds() {
  return closure_20.getSubscribedThreadIds();
};
prototype["isSubscribedToThreads"] = function isSubscribedToThreads(arg0) {
  return closure_20.isSubscribedToThreads(arg0);
};
prototype["isSubscribedToAnyMember"] = function isSubscribedToAnyMember(arg0) {
  return closure_20.isSubscribedToAnyMember(arg0);
};
prototype["isSubscribedToMemberUpdates"] = function isSubscribedToMemberUpdates(arg0) {
  return closure_20.isSubscribedToMemberUpdates(arg0);
};
prototype["isSubscribedToAnyGuildChannel"] = function isSubscribedToAnyGuildChannel(id) {
  const channels = closure_20.get(id).channels;
  let tmp = null != channels;
  if (tmp) {
    const _Object = Object;
    tmp = Object.keys(channels).length > 0;
  }
  return tmp;
};
GuildSubscriptionsStore.displayName = "GuildSubscriptionsStore";
const guildSubscriptionsStore = new GuildSubscriptionsStore(DispatcherDefault, {
  CONNECTION_OPEN: handleConnectionOpenOrResumed,
  CONNECTION_RESUMED: handleConnectionOpenOrResumed,
  CONNECTION_CLOSED: function handleConnectionClosed() {
    _require = false;
    importDefault = false;
    let subscriptions = {};
    const guildId = SelectedGuildStore.getGuildId();
    const pseudoGuild = require("PseudoGuildLookup").getPseudoGuild(guildId);
    let extraGuildIds;
    if (pseudoGuild != null) {
      subscriptions = pseudoGuild.subscriptions;
      if (subscriptions != null) {
        extraGuildIds = subscriptions.getExtraGuildIds();
      }
    }
    if (extraGuildIds == null) {
      extraGuildIds = [];
    }
    const item = closure_20.forEach((item) => {
      let hasItem = extraGuildIds.includes(item);
      if (!hasItem) {
        hasItem = item === SelectedGuildStore.getGuildId();
      }
      if (!hasItem) {
        hasItem = item === RTCConnectionStore.getGuildId();
      }
      if (!hasItem) {
        const channel = ChannelStore.getChannel(SelectedChannelStore.getChannelId());
        let guildId;
        if (channel != null) {
          guildId = channel.getGuildId();
        }
        hasItem = item === guildId;
      }
      if (!hasItem) {
        let tmp10 = null != obj;
        if (tmp10) {
          tmp10 = obj.guildId === item;
        }
        hasItem = tmp10;
      }
      if (!hasItem) {
        closure_20.clearWithoutFlushing(item, c0);
        if (c1) {
          obj[item] = closure_20.get(item);
        }
      }
    });
    const obj2 = require("PseudoGuildLookup");
    const tmp5 = importDefault;
    if (!obj3.isEmpty(subscriptions)) {
      const obj4 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions };
      tmp5(tmp2[17]).dispatch(obj4);
      const tmp5Result = tmp5(tmp2[17]);
    }
  },
  IDLE: function handleIdle(idle) {
    if (idle.idle) {
      _require = false;
      importDefault = true;
      let subscriptions = {};
      let guildId = SelectedGuildStore.getGuildId();
      const pseudoGuild = require("PseudoGuildLookup").getPseudoGuild(guildId);
      let extraGuildIds;
      if (pseudoGuild != null) {
        subscriptions = pseudoGuild.subscriptions;
        if (subscriptions != null) {
          extraGuildIds = subscriptions.getExtraGuildIds();
        }
      }
      if (extraGuildIds == null) {
        extraGuildIds = [];
      }
      const item = closure_20.forEach((item) => {
        let hasItem = extraGuildIds.includes(item);
        if (!hasItem) {
          hasItem = item === SelectedGuildStore.getGuildId();
        }
        if (!hasItem) {
          hasItem = item === RTCConnectionStore.getGuildId();
        }
        if (!hasItem) {
          const channel = ChannelStore.getChannel(SelectedChannelStore.getChannelId());
          let guildId;
          if (channel != null) {
            guildId = channel.getGuildId();
          }
          hasItem = item === guildId;
        }
        if (!hasItem) {
          let tmp10 = null != obj;
          if (tmp10) {
            tmp10 = obj.guildId === item;
          }
          hasItem = tmp10;
        }
        if (!hasItem) {
          closure_20.clearWithoutFlushing(item, c0);
          if (c1) {
            obj[item] = closure_20.get(item);
          }
        }
      });
      const obj2 = require("PseudoGuildLookup");
      const tmp9 = importDefault;
      if (!obj3.isEmpty(subscriptions)) {
        const obj4 = { type: "GUILD_SUBSCRIPTIONS_FLUSH", subscriptions };
        tmp9(tmp4[17]).dispatch(obj4);
        const tmp9Result = tmp9(tmp4[17]);
      }
      obj3 = require("apply");
    } else {
      return false;
    }
  },
  LOGOUT: function handleLogout() {
    closure_20.reset();
  },
  VOICE_CHANNEL_SELECT: handleChannelSelect,
  CHANNEL_SELECT: handleChannelSelect,
  GUILD_CREATE: function handleGuildCreate(guild) {
    if (guild.guild.id === SelectedGuildStore.getGuildId()) {
      const guildId = SelectedGuildStore.getGuildId();
      subscribe(guildId, SelectedChannelStore.getChannelId());
    }
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    closure_20.clearWithoutFlushing(guild.guild.id, true);
  },
  GUILD_SUBSCRIPTIONS_MEMBERS_ADD: function handleMembersAdd(arg0) {
    ({ guildId: require, userIds } = arg0);
    const item = userIds.forEach((item) => {
      if (item !== AuthenticationStore.getId()) {
        closure_20.subscribeUser(_require, item);
      }
    });
    return false;
  },
  GUILD_SUBSCRIPTIONS_MEMBERS_REMOVE: function handleMembersRemove(arg0) {
    ({ guildId: require, userIds } = arg0);
    const item = userIds.forEach((item) => {
      closure_20.unsubscribeUser(_require, item);
    });
    return false;
  },
  GUILD_SUBSCRIPTIONS_ADD_MEMBER_UPDATES: function handleAddMemberUpdatesGuildSubscription(guildId) {
    const result = closure_20.subscribeToMemberUpdates(guildId.guildId);
  },
  GUILD_SUBSCRIPTIONS_REMOVE_MEMBER_UPDATES: function handleRemoveMemberUpdatesGuildSubscription(guildId) {
    const result = closure_20.unsubscribeFromMemberUpdates(guildId.guildId);
  },
  GUILD_SUBSCRIPTIONS_CHANNEL: function handleChannel(arg0) {
    ({ guildId, channelId, ranges } = arg0);
    if (channelId === EVERYONE_CHANNEL_ID) {
      let flag3 = closure_20.subscribeChannel(guildId, channelId, ranges, false);
    } else {
      const channel = ChannelStore.getChannel(channelId);
      flag3 = false;
      if (null != channel) {
        const guildId1 = channel.getGuildId();
        let isPseudoGuildViewIdResult = guildId1 !== guildId;
        if (isPseudoGuildViewIdResult) {
          isPseudoGuildViewIdResult = PseudoGuildLookup.isPseudoGuildViewId(guildId);
        }
        if (isPseudoGuildViewIdResult) {
          closure_20.subscribeToGuild(guildId1);
        }
        let isThreadResult;
        if (channel != null) {
          isThreadResult = channel.isThread();
        }
        if (isThreadResult) {
          if (channel.type === constants.ANNOUNCEMENT_THREAD) {
            let subscribeChannelResult = closure_20.subscribeChannel(guildId1, channel.parent_id, ranges, false);
          } else {
            subscribeChannelResult = channel.isActiveThread();
            if (subscribeChannelResult) {
              subscribeChannelResult = closure_20.subscribeThreadMemberList(
                guildId1,
                channelId,
                SelectedChannelStore.getChannelId(),
              );
            }
          }
        } else {
          flag3 = closure_20.subscribeChannel(guildId1, channelId, ranges, false);
        }
      }
    }
    return flag3;
  },
  GUILD_SUBSCRIPTIONS: function handleGuild(guildId) {
    return closure_20.subscribeToGuild(guildId.guildId);
  },
  CHANNEL_PRELOAD: function handleChannelPreload(guildId) {
    subscribe(guildId.guildId, guildId.channelId);
    return false;
  },
  OVERLAY_TEXT_CHAT_SELECT_CHANNEL: function handleOverlayTextChatSelectChannel(guildId) {
    subscribe(guildId.guildId, guildId.channelId);
    return false;
  },
  INBOX_OPEN: function handleInboxOpen(arg0) {
    const iter = arg0.guildIds[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (null != nextResult) {
        let subscribeToGuildResult = closure_20.subscribeToGuild(tmp2);
      }
      continue;
    }
    return false;
  },
  THREAD_UPDATE: function handleThreadUpdate(channel) {
    channel = channel.channel;
    if (channel.isArchivedThread()) {
      let result = closure_20.unsubscribeThreadMemberList(channel.guild_id, channel.id);
    } else {
      const isActiveThreadResult = channel.isActiveThread();
      let tmp2 = !isActiveThreadResult;
      if (isActiveThreadResult) {
        tmp2 = SelectedChannelStore.getChannelId() !== channel.id;
      }
      result = !tmp2;
      if (!tmp2) {
        ({ guild_id, id } = channel);
        const result1 = closure_20.subscribeThreadMemberList(guild_id, id, SelectedChannelStore.getChannelId());
      }
    }
    return result;
  },
  THREAD_DELETE: function handleThreadDelete(channel) {
    channel = channel.channel;
    return closure_20.unsubscribeThreadMemberList(channel.guild_id, channel.id);
  },
  THREAD_LIST_SYNC: resubscribe,
});
const size = fn(2);
let result = size.fileFinishedImporting("stores/GuildSubscriptionsStore.tsx");

export default guildSubscriptionsStore;
