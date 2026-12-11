// discord_app/modules/content_inventory/ContentInventoryActivityStore.tsx
import applyDefault from "../../../_runtime/00012_apply.js";
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import ActivityTypes from "../../../discord_common/js/shared/shared-constants/ActivityTypes.tsx";
import utils from "utils.tsx";
import matchUtils from "matchUtils.tsx";
import ContentInventoryTypes from "ContentInventoryTypes.tsx";
import ContentInventoryAuthorType from "../../../discord_common/js/shared/shared-constants/ContentInventoryAuthorType.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import PresenceStore from "../../stores/PresenceStore.tsx";
import VoiceStateStore from "../../stores/VoiceStateStore.tsx";
import ContentInventoryStore from "ContentInventoryStore.tsx";

require = fn;
function entryToKey(content) {
  return "" + content.author_id + ":" + content.id;
}
function getMatchingActivity(author_type) {
  _require = author_type;
  let tmp3 = null;
  if (!obj.isEntryExpired(author_type)) {
    let found;
    if (tmpResult.isEntryActive(author_type)) {
      if (author_type.author_type === tmp(9001).ContentInventoryAuthorType.USER) {
        const activities = PresenceStore.getActivities(author_type.author_id);
        found = activities.find((type) => {
          if (type.type === ActivityTypes.ActivityTypes.PLAYING) {
            if (tmpResult.isApplicationEntry(closure_0)) {
              let result = matchUtils.isMatchingApplicationActivity(closure_0, type);
              const tmpResult4 = matchUtils;
            }
            return result;
          }
          let tmp4 = type.type !== ActivityTypes.ActivityTypes.LISTENING;
          if (!tmp4) {
            tmp4 = !ContentInventoryTypes.isListenedSessionEntry(closure_0);
            const tmpResult5 = ContentInventoryTypes;
          }
          result = !tmp4;
          if (!tmp4) {
            result = matchUtils.isMatchingListeningActivity(closure_0, type);
            const tmpResult6 = matchUtils;
          }
        });
      }
    }
    tmp3 = found;
    tmpResult = tmp(8700);
  }
  return tmp3;
}
function hasAuthorLeftActivityVoiceChannel(content) {
  if (obj.isLaunchedActivityEntry(content)) {
    if (tmpResult.isEntryActive(content)) {
      if (content.author_type === ContentInventoryAuthorType.ContentInventoryAuthorType.USER) {
        const channel = ChannelStore.getChannel(content.channel_id);
        const tmp5 = null == channel || !channel.isGuildVocal();
        let tmp6 = !tmp5;
        if (!tmp5) {
          tmp6 = null == VoiceStateStore.getVoiceStateForChannel(channel.id, content.author_id);
        }
        return tmp6;
      }
    }
    tmpResult = utils;
  }
  return false;
}
function detectAuthorLeftVoiceEntries() {
  set = new Set();
  const feeds = ContentInventoryStore.getFeeds();
  const values = feeds.values();
  const iter = values[Symbol.iterator]();
  while (iter !== undefined) {
    let entries = iter.next().entries;
    for (const item10023 of entries) {
      let content = item10023.content;
      let tmp4 = content;
      if (hasAuthorLeftActivityVoiceChannel(content)) {
        let addResult = set.add(entryToKey(tmp4));
      }
      continue;
    }
    continue;
  }
  const isEqualResult = applyDefault.isEqual(set, set);
  let flag = !isEqualResult;
  if (!isEqualResult) {
    flag = true;
  }
  return flag;
}
function detectMatchingActivityForEntries(entries) {
  const updatedKeys = new Set();
  const matchedKeys = new Set();
  const iter = entries[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let tmp4 = getMatchingActivity(nextResult.content);
    let tmp5 = tmp4;
    if (undefined !== tmp4) {
      let tmp8 = entryToKey(tmp2.content);
      let tmp9 = tmp8;
      let addResult = matchedKeys.add(tmp8);
      if (tmp5 !== map.get(tmp8)) {
        let addResult1 = updatedKeys.add(tmp9);
        let result = map.set(tmp9, tmp5);
      }
    }
    continue;
  }
  return { updatedKeys, matchedKeys };
}
function handlePresenceUpdates() {
  let flag = false;
  const arr = Array.from(map.keys());
  const set1 = new Set();
  const feeds = ContentInventoryStore.getFeeds();
  const values = feeds.values();
  const iter = values[Symbol.iterator]();
  while (true) {
    let nextResult = iter.next();
    if (iter === undefined) {
      let obj2 = applyDefault;
      items = [];
      let arraySpreadResult = HermesBuiltin.arraySpread(set1, 0);
      let differenceResult = obj2.difference(arr, items);
      for (const item10081 of differenceResult) {
        let deleteResult = map.delete(item10081);
        flag = true;
        continue;
      }
      return flag;
    } else {
      let tmp8 = nextResult;
      let tmp9 = detectMatchingActivityForEntries;
      if (set.size > 0) {
        let entries1 = tmp8.entries;
        let entries = entries1.filter((content) => {
          content = content.content;
          return !set.has("" + content.author_id + ":" + content.id);
        });
      } else {
        entries = tmp8.entries;
      }
      let tmp9Result = tmp9(entries);
      let updatedKeys = tmp9Result.updatedKeys;
      let matchedKeys = tmp9Result.matchedKeys;
      tmp9 = updatedKeys[Symbol.iterator]();
    }
  }
  set = new Set();
}
let items = [fn(8696).ContentInventoryEntryType.LISTENED_SESSION];
new Set(items);
const map = new Map();
let set = new Set();
const Store = initializeDefault.Store;
class ContentInventoryActivityStore extends Store {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.canRenderContent = function canRenderContent(content_type) {
      const isEntryExpiredResult = utils.isEntryExpired(content_type);
      let tmp2 = !isEntryExpiredResult;
      if (!isEntryExpiredResult) {
        const hasItem = set.has(content_type.content_type);
        let tmp5 = !hasItem;
        if (hasItem) {
          tmp5 = null != applyArgumentsResult.getMatchingActivity(content_type);
        }
        tmp2 = tmp5;
      }
      return tmp2;
    };
    return applyArgumentsResult;
  }
}
const prototype = ContentInventoryActivityStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(ChannelStore, ContentInventoryStore, PresenceStore, VoiceStateStore);
  items = [PresenceStore];
  this.syncWith(items, handlePresenceUpdates);
  const items1 = [ChannelStore, VoiceStateStore];
  this.syncWith(items1, detectAuthorLeftVoiceEntries);
};
prototype["isAuthorLeftVoice"] = function isAuthorLeftVoice(author_id) {
  return set.has("" + author_id.author_id + ":" + author_id.id);
};
prototype["getMatchingActivity"] = function getMatchingActivity(author_id) {
  value = null;
  if (!obj.isEntryExpired(author_id)) {
    const _HermesInternal = HermesInternal;
    value = map.get("" + author_id.author_id + ":" + author_id.id);
  }
  return value;
};
ContentInventoryActivityStore.displayName = "ContentInventoryActivityStore";
const contentInventoryActivityStore = new ContentInventoryActivityStore(DispatcherDefault, {
  CONNECTION_OPEN: function handleConnectionOpen() {
    map.clear();
    set = new Set();
  },
  CONTENT_INVENTORY_SET_FEED: function handleSetContentInventoryFeed(feed) {
    return detectMatchingActivityForEntries(feed.feed.entries).updatedKeys.size > 0 || detectAuthorLeftVoiceEntries();
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/content_inventory/ContentInventoryActivityStore.tsx");

export default contentInventoryActivityStore;
export { entryToKey };
