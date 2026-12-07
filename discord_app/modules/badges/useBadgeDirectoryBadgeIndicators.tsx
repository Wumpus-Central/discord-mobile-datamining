// === Module 13956: useBadgeDirectoryBadgeIndicators ===

// Module 13956 (useBadgeDirectoryBadgeIndicators)
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators" /* 8835 */;
import BadgeUtils from "BadgeUtils" /* 13935 */;
import noop from "module_19" /* 19 */;
import BadgeDirectorySeenStore from "BadgeDirectorySeenStore" /* 13934 */;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/badges/useBadgeDirectoryBadgeIndicators.tsx");

export function isNewIndicatorBadgeId(badgeId) {
  const NEW_INDICATOR_BADGE_IDS = BadgeUtils.NEW_INDICATOR_BADGE_IDS;
  return NEW_INDICATOR_BADGE_IDS.has(badgeId);
}
export function dismissBadgeDirectoryBadgeIndicator(badgeId) {
  const NEW_INDICATOR_BADGE_IDS = BadgeUtils.NEW_INDICATOR_BADGE_IDS;
  if (NEW_INDICATOR_BADGE_IDS.has(badgeId)) {
    const result = BadgeDirectoryActionCreators.markBadgeDirectoryBadgeIndicatorSeen(badgeId);
    const tmpResult = BadgeDirectoryActionCreators;
  }
}
export function useBadgeDirectoryBadgeIndicators(badges) {
  badges = badges.badges;
  const enabled = badges.enabled;
  items = [BadgeDirectorySeenStore];
  const stateFromStores = badges(enabled[4]).useStateFromStores(items, () => seenBadgeIndicators.getSeenBadgeIndicators());
  const obj2 = { badgeIndicatorIds: null };
  const items1 = [badges, enabled, stateFromStores];
  obj2.badgeIndicatorIds = stateFromStores.useMemo(() => {
    const _Set = Set;
    if (enabled) {
      const found = badges.filter((badge_id) => {
        badge_id = badge_id.badge_id;
        const NEW_INDICATOR_BADGE_IDS = badges(enabled[2]).NEW_INDICATOR_BADGE_IDS;
        let hasItem = NEW_INDICATOR_BADGE_IDS.has(badge_id);
        if (hasItem) {
          hasItem = !set.has(badge_id);
        }
        return hasItem;
      });
      let _Set1 = new _Set(found.map((badge_id) => badge_id.badge_id));
    } else {
      _Set1 = new _Set();
    }
    return _Set1;
  }, items1);
  return obj2;
}
export function useDismissBadgeDirectoryBadgeIndicator(badgeId) {
  badgeId = badgeId.badgeId;
  const enabled = badgeId.enabled;
  items = [badgeId, enabled];
  const effect = noop.useEffect(() => {
    if (tmp2) {
      const NEW_INDICATOR_BADGE_IDS = BadgeUtils.NEW_INDICATOR_BADGE_IDS;
      if (NEW_INDICATOR_BADGE_IDS.has(badgeId)) {
        const result = BadgeDirectoryActionCreators.markBadgeDirectoryBadgeIndicatorSeen(badgeId);
        const tmp3Result = BadgeDirectoryActionCreators;
      }
    }
    tmp2 = null != badgeId && enabled;
  }, items);
}