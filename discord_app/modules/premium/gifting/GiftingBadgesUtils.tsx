// discord_app/modules/premium/gifting/GiftingBadgesUtils.tsx
import util from "../../../intl/index.native.tsx";
import _modDef3000 from "GiftingBadge.messages.js";
import BadgeId from "../../../../discord_common/js/shared/shared-constants/BadgeId.tsx";
import BadgeDirectoryActionCreators from "../../badges/BadgeDirectoryActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import BadgeDirectoryStore from "../../badges/BadgeDirectoryStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
let closure_5 = fn(8857).getSingleRequirementThreshold;
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/gifting/GiftingBadgesUtils.tsx");

export function getGiftingBadgeAccessibilityLabel(name) {
  let str;
  const count = closure_5(name);
  if (name != null) {
    str = name.name;
  }
  if (str == null) {
    str = "";
  }
  const intl = util.intl;
  return "" + str + ", " + intl.formatToPlainString(_modDef3000.qvx9E4, { count });
}
export function getGiftingBadgeProgressPercent(badgeProgress, currentTier, nextTier) {
  const tmp = closure_5(currentTier);
  const tmp2 = closure_5(nextTier);
  if (null != nextTier) {
    let num6 = 100;
    if (tmp2 > 0) {
      num6 = (badgeProgress / tmp2) * 100;
    }
    let num3 = num6;
  } else {
    num3 = 100;
    if (tmp > 0) {
      const _Math = Math;
      num3 = (Math.min(tmp, badgeProgress) / tmp) * 100;
    }
  }
  return Math.min(Math.max(num3, 0), 100);
}
export function getGiftingBadgeTierIconUrl(nextTier) {
  let prop;
  if (nextTier != null) {
    prop = nextTier.complex_icon_static_url;
  }
  if (prop == null) {
    let simple_icon_url;
    if (nextTier != null) {
      simple_icon_url = nextTier.simple_icon_url;
    }
    prop = simple_icon_url;
  }
  return prop;
}
export function useIsEligibleToShowGiftingBadgeCoachmark() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.enabled;
  if (flag === undefined) {
    flag = true;
  }
  let stateFromStores;
  items = [UserStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let flag;
    if (currentUser != null) {
      flag = currentUser.hasHadPremium();
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  });
  const obj2 = stateFromStores(504);
  const result = stateFromStores(5250).useIsDismissibleContentDismissed_UNSAFE(
    stateFromStores(5051).DismissibleContent.NEW_GIFTING_BADGES_COACHMARK,
  );
  const obj3 = stateFromStores(5250);
  const items1 = [BadgeDirectoryStore];
  let tmp4 = !result;
  const stateFromStores1 = stateFromStores(504).useStateFromStores(items1, () =>
    badgeById.getBadgeById(stateFromStores(dependencyMap[8]).BadgeId.GIFTING),
  );
  if (!result) {
    tmp4 = flag;
  }
  if (tmp4) {
    tmp4 = stateFromStores;
  }
  stateFromStores = tmp4;
  const items2 = [tmp4];
  const effect = noop.useEffect(() => {
    if (stateFromStores) {
      const badge = BadgeDirectoryActionCreators.fetchBadge(BadgeId.BadgeId.GIFTING);
    }
  }, items2);
  if (tmp4) {
    tmp4 = null != stateFromStores1;
  }
  return tmp4;
}
