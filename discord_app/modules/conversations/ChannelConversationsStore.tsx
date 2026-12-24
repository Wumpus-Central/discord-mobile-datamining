// discord_app/modules/conversations/ChannelConversationsStore.tsx
import SnowflakeUtilsDefault from "../../utils/SnowflakeUtils.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import privDefault from "../../../_runtime/01460_priv.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import ChannelStore from "../../stores/ChannelStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import ConversationConsumerStore from "ConversationConsumerStore.tsx";
import ConversationStore from "ConversationStore.tsx";
import SelectedConversationStore from "SelectedConversationStore.tsx";

const require = fn;
function evictChannel(arg0) {
  let hasItem = navigation.has(arg0);
  navigation.del(arg0);
  if (!hasItem) {
    hasItem = map.delete(arg0);
  }
  return hasItem;
}
function resetState() {
  navigation.reset();
  map.clear();
  closure_14 = closure_14 + 1;
}
const ConversationConstants = fn(5971);
({
  CONVERSATION_COLORS: closure_8,
  CONVERSATION_FEEDBACK_RATINGS_CACHE_MAX: closure_9,
  MAX_CONVERSATIONS_PER_CHANNEL: closure_10,
  MAX_CHANNELS_WITH_CONVERSATIONS,
} = ConversationConstants);
const navigation = new privDefault({
  max: MAX_CHANNELS_WITH_CONVERSATIONS,
  dispose: function cleanupChannelSideState(arg0) {
    return map.delete(arg0);
  },
});
let map = new Map();
let closure_14 = 0;
class ChannelConversationsStore extends tmp2 {}
const prototype = ChannelConversationsStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(ChannelStore, SelectedChannelStore, ConversationStore, SelectedConversationStore);
};
prototype["getCacheVersion"] = function getCacheVersion() {
  return closure_14;
};
prototype["hasChannelData"] = function hasChannelData(id) {
  return navigation.has(id);
};
prototype["getConversationIds"] = function getConversationIds(id) {
  const peekResult = navigation.peek(id);
  let conversationIds;
  if (peekResult != null) {
    conversationIds = peekResult.conversationIds;
  }
  if (conversationIds == null) {
    conversationIds = null;
  }
  return conversationIds;
};
prototype["getRetainedConversationIds"] = function getRetainedConversationIds() {
  const values = navigation.values();
  return values.flatMap((conversationIds) => conversationIds.conversationIds);
};
prototype["hasConversation"] = function hasConversation(arg0, arg1) {
  const peekResult = navigation.peek(arg0);
  let hasItem;
  if (peekResult != null) {
    const conversationIds = peekResult.conversationIds;
    hasItem = conversationIds.includes(arg1);
  }
  return true === hasItem;
};
prototype["getEdgeMarker"] = function getEdgeMarker(id, after) {
  const peekResult = navigation.peek(id);
  if (null == peekResult) {
    return null;
  }
};
prototype["isPendingFetch"] = function isPendingFetch(id) {
  return map.has(id);
};
prototype["isListFetchPending"] = function isListFetchPending(arg0, arg1, arg2) {
  value = map.get(arg0);
  let value2;
  if (value != null) {
    const requests = value.requests;
    value2 = requests.get(arg1);
  }
  let tmp4 = null != value2;
  if (tmp4) {
    tmp4 = null == arg2 || value2 === arg2;
    const tmp6 = null == arg2 || value2 === arg2;
  }
  return tmp4;
};
prototype["getConversationColor"] = function getConversationColor(arg0, arg1) {
  const peekResult = navigation.peek(arg0);
  if (null == peekResult) {
    return null;
  } else {
    const conversationIds = peekResult.conversationIds;
    const index = conversationIds.indexOf(arg1);
    let tmp4 = null;
    if (-1 !== index) {
      tmp4 = length[index % length.length];
    }
    return tmp4;
  }
};
prototype["getConversationFeedbackRating"] = function getConversationFeedbackRating(arg0, arg1) {
  const peekResult = navigation.peek(arg0);
  value = undefined;
  if (peekResult != null) {
    const recentFeedbackRatingsByConversationId = peekResult.recentFeedbackRatingsByConversationId;
    value = recentFeedbackRatingsByConversationId.get(arg1);
  }
  if (value == null) {
    value = null;
  }
  return value;
};
ChannelConversationsStore.displayName = "ChannelConversationsStore";
const channelConversationsStore = new ChannelConversationsStore(DispatcherDefault, {
  CHANNEL_CONVERSATIONS_FETCH_START: function handleFetchStart(isJump) {
    ({ channelId, guildId, requestKey, requestId } = isJump);
    if (isJump.isJump) {
      map.delete(channelId);
    }
    value = map.get(channelId);
    if (null == value) {
      const obj2 = { guildId, requests: null };
      const _Map = Map;
      map = new Map();
      obj2.requests = map;
      const result = map.set(channelId, obj2);
      value = obj2;
    }
    const requests = value.requests;
    const result1 = requests.set(requestKey, requestId);
  },
  CHANNEL_CONVERSATIONS_FETCH_SUCCESS: function handleFetchSuccess(requestId) {
    ({ channelId, rawConversations, direction, anchor, isJump, requestKey } = requestId);
    _require = undefined;
    set = undefined;
    value = map.get(channelId);
    let value2;
    if (value != null) {
      const requests = value.requests;
      value2 = requests.get(requestKey);
    }
    let flag = value2 === requestId.requestId;
    if (flag) {
      const requests2 = value.requests;
      requests2.delete(requestKey);
      flag = true;
      if (0 === value.requests.size) {
        map.delete(channelId);
        flag = true;
      }
    }
    if (flag) {
      const mapped = rawConversations.map((id) => ConversationStore.getConversation(id.id));
      const found = mapped.filter(require("GlobalUtils").isNotNullish);
      const peekResult = navigation.peek(channelId);
      const peekResult1 = navigation.peek(channelId);
      let conversationIds;
      if (peekResult1 != null) {
        conversationIds = peekResult1.conversationIds;
      }
      if (conversationIds == null) {
        conversationIds = [];
      }
      const mapped1 = conversationIds.map((item) => ConversationStore.getConversation(item));
      const found1 = mapped1.filter(require("GlobalUtils").isNotNullish);
      _require = SelectedConversationStore.getSelectedConversationId(channelId);
      let found2 = found1;
      if (isJump) {
        found2 = found1.filter((id) => id.id === closure_0);
      }
      let timestamp1 = null;
      if (!isJump) {
        let reachedOldest;
        if (peekResult != null) {
          reachedOldest = peekResult.reachedOldest;
        }
        if (reachedOldest == null) {
          reachedOldest = null;
        }
        timestamp1 = reachedOldest;
      }
      let tmp12 = null;
      if (!isJump) {
        let reachedNewest;
        if (peekResult != null) {
          reachedNewest = peekResult.reachedNewest;
        }
        if (reachedNewest == null) {
          reachedNewest = null;
        }
        tmp12 = reachedNewest;
      }
      const _Set = Set;
      set = new Set(found2.map((id) => id.id));
      let timestamp = tmp12;
      if (tmp19) {
        let tmp26 = tmp25;
        if ("before" === direction) {
          tmp26 = null == anchor;
        }
        if (tmp26) {
          const _Date3 = Date;
          timestamp = Date.now();
        }
        const arr6 = (function mergeConversations(found2, found) {
          map = new Map();
          const iter = found2[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let result = map.set(nextResult.id, nextResult);
            continue;
          }
          const iter2 = found[Symbol.iterator]();
          const nextResult1 = iter2.next();
          while (iter2 !== undefined) {
            let result1 = map.set(nextResult1.id, nextResult1);
            continue;
          }
          const arr = Array.from(map.values());
          const sorted = arr.sort((startMessageId, startMessageId2) =>
            set(closure_1_2[8]).compare(startMessageId.startMessageId, startMessageId2.startMessageId),
          );
          return arr;
        })(found2, found);
        let tmp28 = timestamp;
        let tmp29 = timestamp1;
        let substr = arr6;
        if (arr6.length > closure_10) {
          if ("after" === direction) {
            substr = arr6.slice(arr6.length - closure_10);
            tmp28 = timestamp;
            tmp29 = null;
          } else if (tmp25) {
            substr = arr6.slice(0, closure_10);
            tmp28 = null;
            tmp29 = timestamp1;
          } else {
            closure_129_0 = anchor;
            let num3 = 0;
            if (null != anchor) {
              length = arr6.findIndex(
                (startMessageId) => SnowflakeUtilsDefault.compare(startMessageId.startMessageId, closure_0) >= 0,
              );
              if (-1 === length) {
                length = arr6.length;
              }
              const _Math = Math;
              const _Math2 = Math;
              const _Math3 = Math;
              num3 = Math.max(0, Math.min(length - Math.floor(closure_10 / 2), arr6.length - closure_10));
            }
            let tmp30 = timestamp1;
            if (num3 > 0) {
              tmp30 = null;
            }
            let tmp31 = timestamp;
            if (num3 + closure_10 < arr6.length) {
              tmp31 = null;
            }
            substr = arr6.slice(num3, num3 + closure_10);
            tmp28 = tmp31;
            tmp29 = tmp30;
          }
        }
        let guildId;
        if (peekResult != null) {
          guildId = peekResult.guildId;
        }
        if (guildId == null) {
          const first = substr[0];
          let guildId1;
          if (first != null) {
            guildId1 = first.guildId;
          }
          guildId = guildId1;
        }
        if (guildId == null) {
          const channel = ChannelStore.getChannel(channelId);
          let guild_id;
          if (channel != null) {
            guild_id = channel.guild_id;
          }
          guildId = guild_id;
        }
        if (guildId == null) {
          guildId = null;
        }
        const obj2 = {
          guildId,
          conversationIds: substr.map((id) => id.id),
          recentFeedbackRatingsByConversationId: null,
          reachedOldest: null,
          reachedNewest: null,
        };
        let prop;
        if (peekResult != null) {
          prop = peekResult.recentFeedbackRatingsByConversationId;
        }
        if (prop == null) {
          const obj4 = { max };
          prop = new set(1460)(obj4);
        }
        obj2.recentFeedbackRatingsByConversationId = prop;
        obj2.reachedOldest = tmp29;
        obj2.reachedNewest = tmp28;
        if (null != peekResult) {
          const _Object = Object;
          const merged = Object.assign(peekResult, obj2);
        } else {
          let result = navigation.set(channelId, obj2);
        }
        return true;
      } else if ("before" === direction) {
        const _Date2 = Date;
        timestamp1 = Date.now();
        let timestamp2 = tmp12;
      } else {
        timestamp2 = tmp12;
        if ("after" === direction) {
          const _Date = Date;
          timestamp2 = Date.now();
        }
      }
      tmp19 = found.some((id) => !set.has(id.id)) || null == anchor;
    } else {
      return false;
    }
  },
  CHANNEL_CONVERSATIONS_FETCH_FAILURE: function handleFetchFailure(requestId) {
    ({ channelId, requestKey } = requestId);
    value = map.get(channelId);
    let value2;
    if (value != null) {
      const requests = value.requests;
      value2 = requests.get(requestKey);
    }
    let flag = value2 === requestId.requestId;
    if (flag) {
      const requests2 = value.requests;
      requests2.delete(requestKey);
      flag = true;
      if (0 === value.requests.size) {
        map.delete(channelId);
        flag = true;
      }
    }
    return flag;
  },
  CHANNEL_SELECT: function handleChannelSelect(channelId) {
    channelId = channelId.channelId;
    let hasItem = null != channelId;
    if (hasItem) {
      hasItem = navigation.has(channelId);
    }
    if (hasItem) {
      value = navigation.get(channelId);
    }
    return false;
  },
  CHANNEL_DELETE: function handleChannelDelete(channel) {
    const id = channel.channel.id;
    let hasItem = navigation.has(id);
    navigation.del(id);
    if (!hasItem) {
      hasItem = map.delete(id);
    }
    return hasItem;
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    guild = guild.guild;
    if ("unavailable" in guild) {
      if (true === guild.unavailable) {
        return false;
      }
    }
    let flag2 = false;
    const keys = navigation.keys();
    const iter = keys[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let peekResult = navigation.peek(nextResult);
      let guildId;
      if (peekResult != null) {
        guildId = peekResult.guildId;
      }
      let tmp7 = guildId === guild.id;
      if (tmp7) {
        tmp7 = evictChannel(tmp3);
      }
      if (tmp7) {
        flag2 = true;
      }
      continue;
    }
    while (tmp11 !== undefined) {
      let tmp14 = _slicedToArray(tmp12, 2);
      let first = tmp14[0];
      let tmp16 = tmp14[1].guildId === guild.id;
      if (tmp16) {
        tmp16 = evictChannel(first);
      }
      if (tmp16) {
        flag2 = true;
      }
      continue;
    }
    return flag2;
  },
  LOAD_MESSAGES_SUCCESS: function handleLoadMessagesSuccess(channelId) {
    channelId = channelId.channelId;
    if (null != channelId.jump) {
      if (SelectedChannelStore.getChannelId() === channelId) {
        const peekResult = navigation.peek(channelId);
        let flag = null != peekResult;
        if (flag) {
          peekResult.reachedOldest = null;
          peekResult.reachedNewest = null;
          flag = true;
        }
        return flag;
      }
    }
    return false;
  },
  SET_CONVERSATION_FEEDBACK_RATING: function handleSetConversationFeedbackRating(channelId) {
    ({ conversationId, rating } = channelId);
    const peekResult = navigation.peek(channelId.channelId);
    let flag = null != peekResult;
    if (flag) {
      const recentFeedbackRatingsByConversationId = peekResult.recentFeedbackRatingsByConversationId;
      const result = recentFeedbackRatingsByConversationId.set(conversationId, rating);
      flag = true;
    }
    return flag;
  },
  CONNECTION_OPEN: resetState,
  LOGOUT: resetState,
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conversations/ChannelConversationsStore.tsx");

export default channelConversationsStore;
