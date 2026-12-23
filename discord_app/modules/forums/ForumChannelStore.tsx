// discord_app/modules/forums/ForumChannelStore.tsx
import _modDef38 from "../../../_runtime/metro/00038__.js";
import ForumChannelAnalyticsManagerDefault from "tracking/ForumChannelAnalyticsManager.tsx";
import getForumChannelLayoutDefault from "getForumChannelLayout.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";

const require = globalThis.__r;

const require = fn;
let set = new Set();
let obj = {
  layoutType: fn(5257).ForumLayout.LIST,
  sortOrder: fn(5256).ThreadSortOrder.CREATION_DATE,
  tagFilter: set,
  tagSetting: fn(5258).ThreadSearchTagSetting.MATCH_SOME,
};
let closure_6 = function ForumChannelStoreState(set, get) {
  obj = Object.create(new.target.prototype);
  obj.channelStates = {};
  obj.setChannelState = function setChannelState(channelId, arg1) {
    value = channelStates.get();
    const channelState = channelStates.getChannelState(channelId);
    channelStates = {};
    const merged = Object.assign(value.channelStates);
    const merged1 = Object.assign(channelState);
    const merged2 = Object.assign(arg1);
    channelStates[channelId] = {};
    ForumChannelAnalyticsManagerDefault.setLayout(channelId, channelStates[channelId].layoutType);
    const obj2 = {};
    channelStates(1266).batchUpdates(() => {
      channelStates = { channelStates };
      return channelStates.set(channelStates);
    });
  };
  obj.getChannelState = function getChannelState(channelId) {
    if (null == channelId) {
      return obj;
    } else {
      let tmp6 = obj.get().channelStates[channelId];
      if (null == tmp6) {
        const channel = ChannelStore.getChannel(channelId);
        _modDef38(null != channel, "[Forum Channel Store] The channel should not be missing.");
        obj = {
          layoutType: getForumChannelLayoutDefault(channel),
          sortOrder: channel.getDefaultSortOrder(),
          tagFilter: set,
          tagSetting: channel.getDefaultTagSetting(),
        };
        tmp6 = obj;
      }
      return tmp6;
    }
  };
  obj.toggleTagFilter = function toggleTagFilter(channelId, arg1) {
    set = new Set(obj.getChannelState(channelId).tagFilter);
    if (set.has(arg1)) {
      set.delete(arg1);
    } else {
      set.add(arg1);
    }
    obj.setTagFilter(channelId, set);
  };
  obj.setTagFilter = function setTagFilter(id, set) {
    obj = { tagFilter: set };
    obj.setChannelState(id, obj);
    ForumChannelAnalyticsManagerDefault.setFilterTagIds(set);
  };
  obj.setSortOrder = function setSortOrder(channelId, sortOrder) {
    obj = { sortOrder };
    obj.setChannelState(channelId, obj);
    ForumChannelAnalyticsManagerDefault.setSortOrder(sortOrder);
  };
  obj.setLayoutType = function setLayoutType(channelId, c8) {
    obj = { layoutType };
    obj.setChannelState(channelId, obj);
  };
  obj.setTagSetting = function setTagSetting(channelId, tagSetting) {
    obj = { tagSetting };
    obj.setChannelState(channelId, obj);
    ForumChannelAnalyticsManagerDefault.setTagSetting(tagSetting);
  };
  obj.set = set;
  obj.get = get;
  return obj;
}.prototype;
const module_560 = fn(560);
let closure_7 = module_560.create((set, get) => {
  if (typeof closure_6 === "function") {
    obj = Object.create(tmp.prototype);
    obj.channelStates = {};
    obj.setChannelState = function setChannelState(channelId, arg1) {
      value = channelStates.get();
      const channelState = channelStates.getChannelState(channelId);
      channelStates = {};
      const merged = Object.assign(value.channelStates);
      const merged1 = Object.assign(channelState);
      const merged2 = Object.assign(arg1);
      channelStates[channelId] = {};
      ForumChannelAnalyticsManagerDefault.setLayout(channelId, channelStates[channelId].layoutType);
      const obj2 = {};
      channelStates(1266).batchUpdates(() => {
        channelStates = { channelStates };
        return channelStates.set(channelStates);
      });
    };
    obj.getChannelState = function getChannelState(channelId) {
      if (null == channelId) {
        return obj;
      } else {
        let tmp6 = obj.get().channelStates[channelId];
        if (null == tmp6) {
          const channel = ChannelStore.getChannel(channelId);
          _modDef38(null != channel, "[Forum Channel Store] The channel should not be missing.");
          obj = {
            layoutType: getForumChannelLayoutDefault(channel),
            sortOrder: channel.getDefaultSortOrder(),
            tagFilter: set,
            tagSetting: channel.getDefaultTagSetting(),
          };
          tmp6 = obj;
        }
        return tmp6;
      }
    };
    obj.toggleTagFilter = function toggleTagFilter(channelId, arg1) {
      set = new Set(obj.getChannelState(channelId).tagFilter);
      if (set.has(arg1)) {
        set.delete(arg1);
      } else {
        set.add(arg1);
      }
      obj.setTagFilter(channelId, set);
    };
    obj.setTagFilter = function setTagFilter(id, set) {
      obj = { tagFilter: set };
      obj.setChannelState(id, obj);
      ForumChannelAnalyticsManagerDefault.setFilterTagIds(set);
    };
    obj.setSortOrder = function setSortOrder(channelId, sortOrder) {
      obj = { sortOrder };
      obj.setChannelState(channelId, obj);
      ForumChannelAnalyticsManagerDefault.setSortOrder(sortOrder);
    };
    obj.setLayoutType = function setLayoutType(channelId, c8) {
      obj = { layoutType };
      obj.setChannelState(channelId, obj);
    };
    obj.setTagSetting = function setTagSetting(channelId, tagSetting) {
      obj = { tagSetting };
      obj.setChannelState(channelId, obj);
      ForumChannelAnalyticsManagerDefault.setTagSetting(tagSetting);
    };
    obj.set = set;
    obj.get = get;
    return obj;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/forums/ForumChannelStore.tsx");

export function useForumChannelStore(parent_id) {
  _require = parent_id;
  obj = closure_7();
  const gameInvitesListViewEnabled = require("GameInvitesListViewExperiment").useGameInvitesListViewEnabled();
  const obj2 = require("GameInvitesListViewExperiment");
  const tmp = _require;
  items = [ChannelStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => ChannelStore.getChannel(closure_0));
  if (null == stateFromStores) {
    return obj;
  } else {
    const channelState = obj.getChannelState(parent_id);
    let tmp5 = channelState;
    if (stateFromStores.isGameInvitesChannel()) {
      tmp5 = channelState;
      if (!gameInvitesListViewEnabled) {
        const obj4 = {};
        const merged = Object.assign(channelState);
        obj4.layoutType = tmp(5257).ForumLayout.GRID;
        tmp5 = obj4;
      }
    }
    return tmp5;
  }
  const obj3 = require("initialize");
}
export function useForumChannelStoreApi() {
  return closure_7;
}
