// discord_app/modules/home/HomeRecentMessagesStore.tsx
import SnowflakeUtilsDefault from "../../utils/SnowflakeUtils.tsx";
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import BackoffDefault from "../../../discord_common/js/packages/backoff/Backoff.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import DurationsDefault from "../../utils/Durations.tsx";
import MessageRecordUtils from "../messages/MessageRecordUtils.tsx";
import uniqByDefault from "../../../_runtime/15645_uniqBy.js";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import RelationshipStore from "../../stores/RelationshipStore.tsx";
import UserStore from "../../stores/UserStore.tsx";

require = fn;
const HomeConstants = fn(15644);
({ RECENT_MESSAGES_FETCH_INTERVAL_MS: closure_6, RECENT_MESSAGES_PER_CHANNEL: metroImportDefault } = HomeConstants);
let closure_8 = Object.freeze([]);
let map = new Map();
const Store = initializeDefault.Store;
class HomeRecentMessagesStore extends Store {}
const prototype = HomeRecentMessagesStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(AuthenticationStore, RelationshipStore, UserStore);
};
prototype["getStatus"] = function getStatus(arg0) {
  value = map.get(arg0);
  let status;
  if (value != null) {
    status = value.status;
  }
  if (status == null) {
    status = null;
  }
  return status;
};
prototype["getRetryBackoff"] = function getRetryBackoff(arg0, arg1) {
  value = map.get(arg0);
  let status;
  if (value != null) {
    status = value.status;
  }
  let backoff;
  if ("error" === status) {
    if (value.fetchedAt === arg1) {
      backoff = value.backoff;
    }
  }
  return backoff;
};
prototype["canFetch"] = function canFetch(arg0, arg1) {
  value = map.get(arg0);
  let tmp2 = null == value;
  if (!tmp2) {
    tmp2 = "stale" === value.status;
  }
  if (!tmp2) {
    let tmp3 = "fetched" === value.status;
    if (tmp3) {
      tmp3 = arg1 - value.fetchedAt >= timestampProducer;
    }
    tmp2 = tmp3;
  }
  return tmp2;
};
prototype["getMessages"] = function getMessages(arg0) {
  value = map.get(arg0);
  let messages;
  if (value != null) {
    messages = value.messages;
  }
  if (messages == null) {
    messages = closure_8;
  }
  return messages;
};
const homeRecentMessagesStore = new HomeRecentMessagesStore(DispatcherDefault, {
  CONNECTION_OPEN: function handleConnectionOpen() {
    if (0 === map.size) {
      return false;
    } else {
      const _Map = Map;
      const _Array = Array;
      map = new Map(
        Array.from(map, (arg0) => {
          [tmp, tmp2] = arg0;
          items = [tmp];
          let tmp3 = tmp2;
          if ("error" !== tmp2.status) {
            const obj = {};
            const merged = Object.assign(tmp2);
            obj.status = "stale";
            tmp3 = obj;
          }
          items[1] = tmp3;
          return items;
        }),
      );
    }
  },
  LOGOUT: function handleLogout() {
    const values = map.values();
    for (const item10007 of values) {
      let backoff = item10007.backoff;
      let cancelResult = backoff.cancel();
      continue;
    }
    map = new Map();
  },
  HOME_RECENT_MESSAGES_FETCH_START: function handleFetchStart(channelId) {
    channelId = channelId.channelId;
    value = map.get(channelId);
    let messages;
    if (value != null) {
      messages = value.messages;
    }
    if (messages == null) {
      messages = closure_8;
    }
    const obj = { status: "fetching", messages, fetchedAt: channelId.startedAt, backoff: null };
    const value2 = map.get(channelId);
    let backoff;
    if (value2 != null) {
      backoff = value2.backoff;
    }
    if (backoff == null) {
      const result = 5 * DurationsDefault.Millis.SECOND;
      backoff = new BackoffDefault(result, 5 * DurationsDefault.Millis.MINUTE, true);
    }
    obj.backoff = backoff;
    const result1 = map.set(channelId, obj);
  },
  HOME_RECENT_MESSAGES_FETCH_SUCCESS: function handleFetchSuccess(startedAt) {
    ({ channelId, messages } = startedAt);
    let id;
    value = map.get(channelId);
    if (null != value) {
      if ("fetching" === value.status) {
        if (value.fetchedAt === startedAt.startedAt) {
          const backoff = value.backoff;
          backoff.succeed();
          const mapped = messages.map((item) => id(6167).createMessageRecord(item));
          const sorted = mapped.sort((id, id2) => SnowflakeUtilsDefault.compare(id2.id, id.id));
          const first = sorted[0];
          id = undefined;
          if (first != null) {
            id = first.id;
          }
          const messages1 = value.messages;
          const found = messages1.filter((id) => {
            let tmp2 = null != id;
            if (tmp2) {
              tmp2 = SnowflakeUtilsDefault.compare(id.id, tmp) > 0;
            }
            return tmp2;
          });
          let obj = {};
          const merged = Object.assign(value);
          obj.status = "fetched";
          items = [];
          HermesBuiltin.arraySpread(sorted, HermesBuiltin.arraySpread(found, 0));
          const sorted1 = uniqByDefault(items, "id").sort((id, id2) => SnowflakeUtilsDefault.compare(id2.id, id.id));
          obj.messages = sorted1.slice(0, closure_7);
          const result = map.set(channelId, obj);
          const tmp10Result = uniqByDefault(items, "id");
        }
      }
    }
    return false;
  },
  HOME_RECENT_MESSAGES_FETCH_FAILURE: function handleFetchFailure(channelId) {
    channelId = channelId.channelId;
    value = map.get(channelId);
    if (null != value) {
      if ("fetching" === value.status) {
        if (value.fetchedAt === channelId.startedAt) {
          const obj = {};
          const merged = Object.assign(value);
          obj.status = "error";
          const result = map.set(channelId, obj);
        }
      }
    }
    return false;
  },
  HOME_RECENT_MESSAGES_FETCH_RETRY: function handleFetchRetry(channelId) {
    channelId = channelId.channelId;
    value = map.get(channelId);
    if (null != value) {
      if ("error" === value.status) {
        if (value.fetchedAt === channelId.startedAt) {
          const obj = {};
          const merged = Object.assign(value);
          obj.status = "stale";
          const result = map.set(channelId, obj);
        }
      }
    }
    return false;
  },
  MESSAGE_CREATE: function handleMessageCreate(optimistic) {
    ({ channelId, message } = optimistic);
    if (!optimistic.optimistic) {
      if (!optimistic.isPushNotification) {
        value = map.get(channelId);
        if (null != value) {
          const messages = value.messages;
          if (!messages.some((id) => id.id === message.id)) {
            const obj = {};
            const merged = Object.assign(value);
            items = [MessageRecordUtils.createMessageRecord(message)];
            HermesBuiltin.arraySpread(value.messages, 1);
            obj.messages = items.slice(0, metroImportDefault);
            const result = map.set(channelId, obj);
          }
        }
        return false;
      }
    }
    return false;
  },
  MESSAGE_UPDATE: function handleMessageUpdate(message) {
    message = message.message;
    id = undefined;
    ({ channel_id, id } = message);
    if (null != channel_id) {
      if (null != id) {
        value = map.get(channel_id);
        let num;
        if (value != null) {
          const messages = value.messages;
          num = messages.findIndex((id) => id.id === id);
        }
        if (num == null) {
          num = -1;
        }
        if (null != value) {
          if (-1 !== num) {
            const messages1 = value.messages;
            const substr = messages1.slice();
            substr[num] = MessageRecordUtils.updateMessageRecord(substr[num], message);
            const obj2 = {};
            const merged = Object.assign(value);
            obj2.messages = substr;
            const result = map.set(channel_id, obj2);
          }
        }
        return false;
      }
    }
    return false;
  },
  MESSAGE_DELETE: function handleMessageDelete(channelId) {
    channelId = channelId.channelId;
    items = [channelId.id];
    new Set(items);
    value = map.get(channelId);
    let flag = false;
    if (null != value) {
      const messages = value.messages;
      flag = false;
      if (messages.some((id) => set.has(id.id))) {
        const obj = {};
        const merged = Object.assign(value);
        const messages1 = value.messages;
        obj.messages = messages1.filter((id) => !set.has(id.id));
        const result = map.set(channelId, obj);
      }
    }
    return flag;
  },
  MESSAGE_DELETE_BULK: function handleMessageDeleteBulk(channelId) {
    channelId = channelId.channelId;
    new Set(channelId.ids);
    value = map.get(channelId);
    let flag = false;
    if (null != value) {
      const messages = value.messages;
      flag = false;
      if (messages.some((id) => set.has(id.id))) {
        const obj = {};
        const merged = Object.assign(value);
        const messages1 = value.messages;
        obj.messages = messages1.filter((id) => !set.has(id.id));
        const result = map.set(channelId, obj);
      }
    }
    return flag;
  },
  CHANNEL_DELETE: function handleChannelDelete(channel) {
    channel = channel.channel;
    value = map.get(channel.id);
    if (value != null) {
      const backoff = value.backoff;
      backoff.cancel();
    }
    return map.delete(channel.id) && undefined;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/home/HomeRecentMessagesStore.tsx");

export default homeRecentMessagesStore;
