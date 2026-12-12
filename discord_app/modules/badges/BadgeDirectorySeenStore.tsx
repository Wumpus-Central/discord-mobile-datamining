// === Module 14013: BadgeDirectorySeenStore ===

// Module 14013 (BadgeDirectorySeenStore)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import BadgeUtils from "BadgeUtils" /* 14011 */;

require = fn;
let obj = { seenBadgeIndicatorIds: new Set() };
const PersistedStore = initializeDefault.PersistedStore;
class BadgeDirectorySeenStore extends PersistedStore {
}
const prototype = BadgeDirectorySeenStore.prototype;
prototype["initialize"] = function initialize(seenBadgeIndicatorIds) {
  let prop;
  if (seenBadgeIndicatorIds != null) {
    prop = seenBadgeIndicatorIds.seenBadgeIndicatorIds;
  }
  if (prop == null) {
    prop = [];
  }
  obj = { seenBadgeIndicatorIds: new Set(prop) };
};
prototype["getState"] = function getState() {
  obj = { seenBadgeIndicatorIds: Array.from(obj.seenBadgeIndicatorIds) };
  return obj;
};
prototype["getSeenBadgeIndicators"] = function getSeenBadgeIndicators() {
  return obj.seenBadgeIndicatorIds;
};
BadgeDirectorySeenStore.displayName = "BadgeDirectorySeenStore";
BadgeDirectorySeenStore.persistKey = "BadgeDirectorySeenStore";
const badgeDirectorySeenStore = new BadgeDirectorySeenStore(DispatcherDefault, {
  BADGE_DIRECTORY_MARK_BADGE_INDICATOR_SEEN: function handleMarkBadgeIndicatorSeen(badgeId) {
    badgeId = badgeId.badgeId;
    const seenBadgeIndicatorIds = obj.seenBadgeIndicatorIds;
    if (!seenBadgeIndicatorIds.has(badgeId)) {
      obj = {};
      const merged = Object.assign(obj);
      const _Set = Set;
      items = [];
      items[HermesBuiltin.arraySpread(obj.seenBadgeIndicatorIds, 0)] = badgeId;
      set = new Set(items);
      obj.seenBadgeIndicatorIds = set;
    }
    return false;
  },
  BADGE_ACK_SUCCESS: function handleBadgeAckSuccess(badgeId) {
    badgeId = badgeId.badgeId;
    const NEW_INDICATOR_BADGE_IDS = BadgeUtils.NEW_INDICATOR_BADGE_IDS;
    let hasItem = NEW_INDICATOR_BADGE_IDS.has(badgeId);
    if (hasItem) {
      const seenBadgeIndicatorIds = obj.seenBadgeIndicatorIds;
      if (!seenBadgeIndicatorIds.has(badgeId)) {
        obj = {};
        const merged = Object.assign(obj);
        const _Set = Set;
        items = [];
        items[HermesBuiltin.arraySpread(obj.seenBadgeIndicatorIds, 0)] = badgeId;
        set = new Set(items);
        obj.seenBadgeIndicatorIds = set;
      }
      hasItem = flag;
    }
    return hasItem;
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/badges/BadgeDirectorySeenStore.tsx");

export default badgeDirectorySeenStore;