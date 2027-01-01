// discord_app/modules/conjure/app_channel/conjureDMAppChannel.tsx
import ConjureGuildExperiment from "../experiments/ConjureGuildExperiment.tsx";
import ApplicationFlagUtils from "../../applications/utils/ApplicationFlagUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

const require = globalThis.__r;

require = fn;
function notifyDMAppViewListeners() {
  for (const item10005 of set) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribeDMAppView(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
const Constants = fn(1071);
({ ApplicationFlags: closure_6, ChannelTypes: metroImportDefault } = Constants);
const DMAppChannel = "DMAppChannel";
const map = new Map();
const set = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_channel/conjureDMAppChannel.tsx");

export function openDMAppChannel(channelId, fromPinned) {
  fromPinned = undefined;
  if (fromPinned != null) {
    fromPinned = fromPinned.fromPinned;
  }
  let viewId;
  if (fromPinned != null) {
    viewId = fromPinned.viewId;
  }
  value = map.get(channelId);
  if (!tmp5) {
    const obj2 = { fromPinned: tmp3 };
    let tmp6 = null;
    if (null != viewId) {
      const obj3 = { viewId };
      tmp6 = obj3;
    }
    const merged = Object.assign(tmp6);
    const result = map.set(channelId, obj2);
    notifyDMAppViewListeners();
  }
  tmp5 = null != value && value.fromPinned === (true === fromPinned) && value.viewId === viewId;
}
export function setDMAppChannelViewId(id, id2) {
  value = map.get(id);
  if (tmp2) {
    let obj2 = {};
    const merged = Object.assign(value);
    if (null != id2) {
      const obj3 = { viewId: id2 };
      let obj4 = obj3;
    } else {
      obj4 = { viewId: "diversity" };
    }
    const merged1 = Object.assign(obj4);
    obj2 = map.set(id, obj2);
    notifyDMAppViewListeners();
  }
  tmp2 = null != value && value.viewId !== id2;
}
export function closeDMAppChannel(id) {
  if (map.has(id)) {
    map.delete(id);
    notifyDMAppViewListeners();
  }
}
export function isDMAppChannelOpen(arg0) {
  let hasItem = null != arg0;
  if (hasItem) {
    hasItem = map.has(arg0);
  }
  return hasItem;
}
export function isDMAppChannelOpenedFromPin(id) {
  let tmp = null != id;
  if (tmp) {
    value = map.get(id);
    let fromPinned;
    if (value != null) {
      fromPinned = value.fromPinned;
    }
    tmp = true === fromPinned;
  }
  return tmp;
}
export function getDMAppChannelViewId(arg0) {
  let tmp;
  if (null != arg0) {
    value = map.get(arg0);
    let viewId;
    if (value != null) {
      viewId = value.viewId;
    }
    tmp = viewId;
  }
  return tmp;
}
export function useIsDMAppChannelOpen(id) {
  closure_0 = id;
  return noop.useSyncExternalStore(
    subscribeDMAppView,
    () => {
      let hasItem = null != closure_0;
      if (hasItem) {
        hasItem = map.has(tmp);
      }
      return hasItem;
    },
    () => false,
  );
}
export function useDMAppChannelViewId(arg0) {
  closure_0 = arg0;
  return noop.useSyncExternalStore(
    subscribeDMAppView,
    () => {
      let tmp2;
      if (null != closure_0) {
        value = map.get(tmp);
        let viewId;
        if (value != null) {
          viewId = value.viewId;
        }
        tmp2 = viewId;
      }
      return tmp2;
    },
    () => {},
  );
}
export function useDMAppChannelApplicationId(stateFromStores) {
  _require = stateFromStores;
  items = [UserStore];
  const items1 = [stateFromStores];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let type;
      if (stateFromStores != null) {
        type = stateFromStores.type;
      }
      if (type === constants2.DM) {
        if (!stateFromStores.isSystemDM()) {
          const user = UserStore.getUser(stateFromStores.getRecipientId());
          let bot;
          if (user != null) {
            bot = user.bot;
          }
          let id = null;
          if (true === bot) {
            id = user.id;
          }
          return id;
        }
      }
      return null;
    },
    items1,
  );
  const obj = require("initialize");
  const tmp = _require;
  const hasConjureGuild = require("ConjureGuildExperiment").useHasConjureGuild(DMAppChannel, {
    autoTrackExposure: null != stateFromStores,
  });
  const obj2 = require("ConjureGuildExperiment");
  const obj3 = { autoTrackExposure: null != stateFromStores };
  let tmp5 = null;
  if (hasConjureGuild) {
    tmp5 = stateFromStores;
  }
  const data = require("ApplicationActionCreators").useApplication(tmp5).data;
  let id = null;
  if (null != data) {
    id = null;
    if (tmpResult.hasApplicationFlag(data, constants.DM_OPENS_ACTIVITY)) {
      id = data.id;
    }
    tmpResult = tmp(7909);
  }
  return id;
}
export function hasDMAppChannelCapability(type) {
  if (type.type === constants2.DM) {
    if (!type.isSystemDM()) {
      const user = UserStore.getUser(type.getRecipientId());
      let bot;
      if (user != null) {
        bot = user.bot;
      }
      if (true === bot) {
        const _Object = Object;
        if (obj2.hasConjureGuild(Object.values(GuildStore.getGuilds()), DMAppChannel)) {
          let id = ApplicationStore.getAppIdForBotUserId(user.id);
          if (id == null) {
            id = user.id;
          }
          const application = ApplicationStore.getApplication(id);
          return ApplicationFlagUtils.hasApplicationFlag(application, constants.DM_OPENS_ACTIVITY);
        }
        obj2 = ConjureGuildExperiment;
      }
      return false;
    }
  }
  return false;
}
export function isDMAppChannel(channel) {
  const id = channel.id;
  let hasItem = null != id;
  if (hasItem) {
    hasItem = map.has(id);
  }
  if (hasItem) {
    let flag = false;
    if (channel.type === constants2.DM) {
      flag = false;
      if (!channel.isSystemDM()) {
        const user = UserStore.getUser(channel.getRecipientId());
        let bot;
        if (user != null) {
          bot = user.bot;
        }
        flag = false;
        if (true === bot) {
          const _Object = Object;
          flag = false;
          if (obj2.hasConjureGuild(Object.values(GuildStore.getGuilds()), DMAppChannel)) {
            let id2 = ApplicationStore.getAppIdForBotUserId(user.id);
            if (id2 == null) {
              id2 = user.id;
            }
            const application = ApplicationStore.getApplication(id2);
            flag = ApplicationFlagUtils.hasApplicationFlag(application, constants.DM_OPENS_ACTIVITY);
            const tmp10Result = ApplicationFlagUtils;
          }
          obj2 = ConjureGuildExperiment;
        }
      }
    }
    hasItem = flag;
  }
  return hasItem;
}
