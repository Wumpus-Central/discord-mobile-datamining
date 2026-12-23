// === Module 21456: CapGuildDescriptor ===

// Module 21456 (CapGuildDescriptor)
import CapGuildViewStore from "CapGuildViewStore" /* 21457 */;

const SearchTypes = fn(1071).SearchTypes;
let obj = {
  identity: {
    id: fn(21458).CAP_GUILD_ID,
    aliases: [],
    getGuildRecord() {
      const model = CapGuildViewStore.getModel();
      let guildRecord;
      if (model != null) {
        guildRecord = model.getGuildRecord();
      }
      return guildRecord;
    },
    getDisplayName() {
      return "Cap";
    }
  },
  availability: null,
  navigation: {
    getEntryRoute() {
      items = [undefined, null];
      return items;
    },
    remembersSelection: false,
    resolveRoute(channelId) {
      return CapGuildViewStore.resolveRoute(channelId.channelId);
    }
  },
  channels: null,
  subscriptions: {
    getExtraGuildIds() {
      const model = CapGuildViewStore.getModel();
      let subscriptionGuildIds;
      if (model != null) {
        subscriptionGuildIds = model.getSubscriptionGuildIds();
      }
      if (subscriptionGuildIds == null) {
        subscriptionGuildIds = [];
      }
      return subscriptionGuildIds;
    }
  }
};
const obj2 = {
  isAvailable() {
    return CapGuildViewStore.canAccess();
  },
  stores: null
};
let items = [CapGuildViewStore];
obj2.stores = items;
obj.availability = obj2;
const obj3 = {
  stores: null,
  getChannelList() {
    return CapGuildViewStore.getChannelList();
  },
  containsChannel(arg0) {
    const model = CapGuildViewStore.getModel();
    let flag;
    if (model != null) {
      flag = model.containsChannel(arg0);
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  },
  getChannelRecords() {
    return [];
  },
  getCategoryRecords() {
    return [];
  },
  getChannelRouteGuildId(getGuildId) {
    return getGuildId.getGuildId();
  },
  getSearchContext(isThread) {
    let tmp = null;
    if (null != isThread) {
      tmp = null;
      if (isThread.isThread()) {
        tmp = null;
        if (null != isThread.guild_id) {
          const obj = { type: SearchTypes.GUILD_CHANNEL, guildId: null, channelId: null };
          ({ guild_id: obj.guildId, id: obj.channelId } = isThread);
          tmp = obj;
        }
      }
    }
    return tmp;
  }
};
const items1 = [CapGuildViewStore];
obj3.stores = items1;
obj.channels = obj3;
const size = fn(2);
const result = size.fileFinishedImporting("modules/cap/entrypoints/CapGuildDescriptor.tsx");

export const capDescriptor = obj;