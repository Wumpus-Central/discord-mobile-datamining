// discord_app/modules/badges/useBadgeDirectoryNuxPopoverVariant.tsx
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators.tsx";
import BadgeDirectoryNuxGraphicUtils from "BadgeDirectoryNuxGraphicUtils.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";
import BadgeDirectoryStore from "BadgeDirectoryStore.tsx";

require = fn;
function useBadgeDirectoryNuxPopoverState(currentUserId) {
  currentUserId = currentUserId.currentUserId;
  let flag = currentUserId.fetchCatalog;
  if (flag === undefined) {
    flag = true;
  }
  let stateFromStores;
  let first;
  let ref;
  items = [ref];
  const items1 = [currentUserId];
  stateFromStores = currentUserId(stateFromStores[3]).useStateFromStores(
    items,
    () => {
      let hasCatalogForResult = null != currentUserId;
      if (hasCatalogForResult) {
        hasCatalogForResult = BadgeDirectoryStore.hasCatalogFor(tmp);
      }
      return hasCatalogForResult;
    },
    items1,
  );
  let obj = currentUserId(stateFromStores[3]);
  const items2 = [ref];
  const items3 = [currentUserId];
  const stateFromStores1 = currentUserId(stateFromStores[3]).useStateFromStores(
    items2,
    () => {
      let result = null != currentUserId;
      if (result) {
        result = BadgeDirectoryStore.hasCatalogFetchErrorFor(tmp);
      }
      return result;
    },
    items3,
  );
  first = stateFromStores1(
    first.useState(() => {
      const result = 5 * flag(stateFromStores[5]).Millis.SECOND;
      const tmp = flag(stateFromStores[4]);
      return new flag(stateFromStores[4])(result, 5 * flag(stateFromStores[5]).Millis.MINUTE);
    }),
    1,
  )[0];
  ref = first.useRef(null);
  const items4 = [currentUserId, flag, stateFromStores, stateFromStores1, first];
  const effect = first.useEffect(() => {
    if (null != currentUserId) {
      if (flag) {
        if (stateFromStores) {
          first.succeed();
        } else if (stateFromStores1) {
          if (first.fails < 3) {
            first.fail(() => currentUserId(stateFromStores[6]).fetchBadgeDirectory(closure_1_0, { isRetry: true }));
            return () => first.cancel();
          }
        } else if (ref.current !== currentUserId) {
          ref.current = currentUserId;
          const badgeDirectory = BadgeDirectoryActionCreators.fetchBadgeDirectory(currentUserId);
        }
      }
    }
  }, items4);
  let obj2 = currentUserId(stateFromStores[3]);
  const items5 = [ref];
  const items6 = [currentUserId];
  const stateFromStores2 = currentUserId(stateFromStores[3]).useStateFromStores(
    items5,
    () => {
      let num = 0;
      if (null != currentUserId) {
        const badges = BadgeDirectoryStore.getBadges(tmp);
        num = badges.filter((badge_id) => {
          const BETA_BADGE_IDS = currentUserId(stateFromStores[7]).BETA_BADGE_IDS;
          return BETA_BADGE_IDS.has(badge_id.badge_id) && badge_id.owned;
        }).length;
      }
      return num;
    },
    items6,
  );
  const obj3 = currentUserId(stateFromStores[3]);
  const items7 = [ref];
  const items8 = [currentUserId];
  const stateFromStoresArray = currentUserId(stateFromStores[3]).useStateFromStoresArray(
    items7,
    () => {
      if (null != currentUserId) {
        let badgeDirectoryNuxGraphicIconUrls = BadgeDirectoryNuxGraphicUtils.getBadgeDirectoryNuxGraphicIconUrls(
          BadgeDirectoryStore.getBadges(tmp),
        );
      } else {
        badgeDirectoryNuxGraphicIconUrls = [];
      }
      return badgeDirectoryNuxGraphicIconUrls;
    },
    items8,
  );
  const items9 = [currentUserId, stateFromStores, stateFromStores2, stateFromStoresArray];
  const memo = first.useMemo(() => {
    let tmp = null;
    if (null != currentUserId) {
      tmp = null;
      if (stateFromStores) {
        if (stateFromStores2 > 0) {
          const obj2 = { variant: "progress", newBadgeCount: tmp3, badgeIconUrls: stateFromStoresArray };
        } else {
          const obj = { variant: "no-progress" };
        }
      }
    }
    return tmp;
  }, items9);
  if (flag) {
    flag = first.fails < 3;
  }
  const obj5 = { variantProps: memo, isPending: null };
  let tmp8 = null != currentUserId && !stateFromStores;
  if (tmp8) {
    let tmp9 = !stateFromStores1;
    if (stateFromStores1) {
      tmp9 = flag;
    }
    tmp8 = tmp9;
  }
  obj5.isPending = tmp8;
  return obj5;
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/badges/useBadgeDirectoryNuxPopoverVariant.tsx");

export { useBadgeDirectoryNuxPopoverState };
export function useBadgeDirectoryNuxPopoverVariant(currentUserId) {
  return useBadgeDirectoryNuxPopoverState(currentUserId).variantProps;
}
