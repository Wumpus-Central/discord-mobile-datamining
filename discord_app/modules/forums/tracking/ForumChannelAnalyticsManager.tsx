// discord_app/modules/forums/tracking/ForumChannelAnalyticsManager.tsx
import ChannelStore from "../../../stores/ChannelStore.tsx";

const obj2 = Object.create(
  function ForumChannelAnalyticsManager() {
    const obj = Object.create(new.target.prototype);
    obj.layouts = new Map();
    obj.setFilterTagIds = function setFilterTagIds(filterTagIds) {
      obj.filterTagIds = filterTagIds;
    };
    obj.setSortOrder = function setSortOrder(sortOrder) {
      obj.sortOrder = sortOrder;
    };
    obj.setLayout = function setLayout(arg0, arg1) {
      const layouts = obj.layouts;
      const result = layouts.set(arg0, arg1);
    };
    obj.setTagSetting = function setTagSetting(tagSetting) {
      obj.tagSetting = tagSetting;
    };
    obj.getFilterTagIdsAnalytics = function getFilterTagIdsAnalytics() {
      if (null != obj.filterTagIds) {
        const _Array = Array;
        items = Array.from(tmp.filterTagIds);
      } else {
        items = [];
      }
      return items;
    };
    obj.getSortOrderAnalytics = function getSortOrderAnalytics(id) {
      let sortOrder = obj.sortOrder;
      if (sortOrder == null) {
        const channel = ChannelStore.getChannel(id);
        let defaultSortOrder;
        if (channel != null) {
          defaultSortOrder = channel.getDefaultSortOrder();
        }
        sortOrder = defaultSortOrder;
      }
      return sortOrder;
    };
    obj.getLayoutAnalytics = function getLayoutAnalytics(id) {
      const channel = ChannelStore.getChannel(id);
      let tmp5Result;
      if (null != channel) {
        const layouts = obj.layouts;
        tmp5Result = obj2(8461)(channel, layouts.get(id));
        const tmp5 = obj2(8461);
      }
      return tmp5Result;
    };
    obj.getTagSettingAnalytics = function getTagSettingAnalytics(id) {
      let tagSetting = obj.tagSetting;
      if (tagSetting == null) {
        const channel = ChannelStore.getChannel(id);
        let defaultTagSetting;
        if (channel != null) {
          defaultTagSetting = channel.getDefaultTagSetting();
        }
        tagSetting = defaultTagSetting;
      }
      return tagSetting;
    };
    return obj;
  }.prototype.prototype,
);
obj2.layouts = new Map();
obj2.setFilterTagIds = function setFilterTagIds(filterTagIds) {
  obj.filterTagIds = filterTagIds;
};
obj2.setSortOrder = function setSortOrder(sortOrder) {
  obj.sortOrder = sortOrder;
};
obj2.setLayout = function setLayout(arg0, arg1) {
  const layouts = obj.layouts;
  const result = layouts.set(arg0, arg1);
};
obj2.setTagSetting = function setTagSetting(tagSetting) {
  obj.tagSetting = tagSetting;
};
obj2.getFilterTagIdsAnalytics = function getFilterTagIdsAnalytics() {
  if (null != obj.filterTagIds) {
    const _Array = Array;
    items = Array.from(tmp.filterTagIds);
  } else {
    items = [];
  }
  return items;
};
obj2.getSortOrderAnalytics = function getSortOrderAnalytics(id) {
  let sortOrder = obj.sortOrder;
  if (sortOrder == null) {
    const channel = ChannelStore.getChannel(id);
    let defaultSortOrder;
    if (channel != null) {
      defaultSortOrder = channel.getDefaultSortOrder();
    }
    sortOrder = defaultSortOrder;
  }
  return sortOrder;
};
obj2.getLayoutAnalytics = function getLayoutAnalytics(id) {
  const channel = ChannelStore.getChannel(id);
  let tmp5Result;
  if (null != channel) {
    const layouts = obj.layouts;
    tmp5Result = obj2(8461)(channel, layouts.get(id));
    const tmp5 = obj2(8461);
  }
  return tmp5Result;
};
obj2.getTagSettingAnalytics = function getTagSettingAnalytics(id) {
  let tagSetting = obj.tagSetting;
  if (tagSetting == null) {
    const channel = ChannelStore.getChannel(id);
    let defaultTagSetting;
    if (channel != null) {
      defaultTagSetting = channel.getDefaultTagSetting();
    }
    tagSetting = defaultTagSetting;
  }
  return tagSetting;
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/forums/tracking/ForumChannelAnalyticsManager.tsx");

export default obj2;
