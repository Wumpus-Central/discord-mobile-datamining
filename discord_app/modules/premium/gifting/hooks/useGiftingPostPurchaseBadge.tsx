// discord_app/modules/premium/gifting/hooks/useGiftingPostPurchaseBadge.tsx
import BadgeId from "../../../../../discord_common/js/shared/shared-constants/BadgeId.tsx";
import BadgeDirectoryActionCreators from "../../../badges/BadgeDirectoryActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import BadgeDirectoryStore from "../../../badges/BadgeDirectoryStore.tsx";

require = fn;
let closure_5 = fn(8794).getSingleRequirementThreshold;
const GiftingBadgeConstants = fn(13686);
({
  getNextTierForProgress: closure_6,
  getRemainingGiftsToNextTier: metroImportDefault,
  getTierForProgress: closure_8,
} = GiftingBadgeConstants);
const TierState = { UNLOCKED: "unlocked", CURRENT: "current", LOCKED: "locked" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPostPurchaseBadge.tsx");

export { TierState };
export function useGiftingPostPurchaseBadge(badgeProgress) {
  const prePurchaseProgress = badgeProgress.prePurchaseProgress;
  let stateFromStores;
  let memo;
  dependencyMap = undefined;
  noop = undefined;
  let simple_icon_url;
  items = [simple_icon_url];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () =>
    simple_icon_url.getBadgeById(stateFromStores(_undefined[4]).BadgeId.GIFTING),
  );
  let tiers;
  if (stateFromStores != null) {
    tiers = stateFromStores.tiers;
  }
  const items1 = [tiers];
  memo = noop.useMemo(() => {
    let tiers;
    if (stateFromStores != null) {
      tiers = stateFromStores.tiers;
    }
    if (tiers == null) {
      tiers = [];
    }
    items = [...tiers];
    return items.sort((arg0, arg1) => closure_1_5(arg0) - closure_1_5(arg1));
  }, items1);
  const sum = prePurchaseProgress + badgeProgress.quantity;
  dependencyMap = sum;
  const tmp8 = closure_8(memo, prePurchaseProgress);
  let tmp9 = closure_8(memo, sum);
  noop = tmp9;
  const tmp10 = closure_6(memo, sum);
  const tmp11 = closure_7(memo, sum);
  let tmp12 = null != tmp9;
  if (tmp12) {
    let key;
    if (tmp8 != null) {
      key = tmp8.key;
    }
    tmp12 = tmp9.key !== key;
  }
  let key1 = null;
  if (tmp12) {
    key1 = tmp9.key;
  }
  closure_129_0 = key1;
  let obj = stateFromStores(504);
  const tmp3 = simple_icon_url;
  const items2 = [tmp3];
  const items3 = [key1];
  const stateFromStores1 = stateFromStores(504).useStateFromStores(
    items2,
    () => {
      if (null == stateFromStores) {
        return false;
      } else {
        const badgeById = BadgeDirectoryStore.getBadgeById(BadgeId.BadgeId.GIFTING);
        let has_updates;
        if (badgeById != null) {
          has_updates = badgeById.has_updates;
        }
        return true === has_updates && badgeById.current_tier === tmp;
      }
    },
    items3,
  );
  const tmpResult = stateFromStores(504);
  let isBadgeUnreadStateEnabled = stateFromStores1;
  if (stateFromStores1) {
    isBadgeUnreadStateEnabled = tmpResult3.useIsBadgeUnreadStateEnabled({
      location: "GiftingPostPurchaseModal",
      hasUnread: stateFromStores1,
    });
  }
  closure_129_1 = isBadgeUnreadStateEnabled;
  const items4 = [isBadgeUnreadStateEnabled];
  const effect = obj2.useEffect(() => {
    if (memo) {
      BadgeDirectoryActionCreators.ackBadge(BadgeId.BadgeId.GIFTING);
    }
  }, items4);
  simple_icon_url = undefined;
  if (stateFromStores != null) {
    simple_icon_url = stateFromStores.simple_icon_url;
  }
  const items5 = [memo, tmp9, sum, simple_icon_url];
  const memo1 = obj2.useMemo(
    () =>
      memo.map((name, index) => {
        let str = name.name;
        if (str == null) {
          str = "";
        }
        key = undefined;
        if (key != null) {
          key = key.key;
        }
        if (name.key === key) {
          let LOCKED = constants.CURRENT;
          const intl2 = stateFromStores(1112).intl;
          const obj2 = { tierName: str };
          let formatToPlainStringResult = intl2.formatToPlainString(memo(3005).I8RvS0, obj2);
        } else if (dependencyMap2 >= closure_2_5(name)) {
          LOCKED = constants.UNLOCKED;
          formatToPlainStringResult = str;
        } else {
          LOCKED = constants.LOCKED;
          const intl = stateFromStores(1112).intl;
          const obj = { tierName: str };
          formatToPlainStringResult = intl.formatToPlainString(memo(3005)["DymT/f"], obj);
        }
        const obj3 = {
          tier: name,
          state: LOCKED,
          a11yLabel: formatToPlainStringResult,
          iconUrl: null,
          incomingFill: null,
          outgoingFill: null,
          isFirst: null,
          isLast: null,
        };
        simple_icon_url = name.simple_icon_url;
        if (simple_icon_url == null) {
          simple_icon_url = closure_1_4;
        }
        obj3.iconUrl = simple_icon_url;
        let num = 0;
        if (null != dependencyMap[index - 1]) {
          if (null == name) {
            num = tmp20(-1, 0);
          } else {
            const tmp23 = closure_2_5(tmp16);
            const tmp24 = closure_2_5(name);
            if (tmp24 <= tmp23) {
              let num3 = 0;
              if (dependencyMap2 >= tmp24) {
                num3 = 1;
              }
              let bound = num3;
            } else {
              const _Math = Math;
              const _Math2 = Math;
              bound = Math.min(Math.max((dependencyMap2 - tmp23) / (tmp24 - tmp23), 0), 1);
            }
          }
        }
        obj3.incomingFill = num;
        if (null == dependencyMap[index + 1]) {
          obj3.outgoingFill = tmp28(0, 1);
          obj3.isFirst = null == tmp16;
          obj3.isLast = null == tmp17;
          return obj3;
        } else {
          const tmp31 = closure_2_5(name);
          const tmp32 = closure_2_5(tmp17);
          if (tmp32 <= tmp31) {
            let num5 = 0;
            if (dependencyMap2 >= tmp32) {
              num5 = 1;
            }
            let bound1 = num5;
          } else {
            const _Math3 = Math;
            const _Math4 = Math;
            bound1 = Math.min(Math.max((dependencyMap2 - tmp31) / (tmp32 - tmp31), 0), 1);
          }
        }
      }),
    items5,
  );
  let tmp19 = null;
  if (0 !== memo1.length) {
    if (null == tmp10) {
      const intl3 = tmp(1112).intl;
      let stringResult = intl3.string(memo(3005)["MM/fZo"]);
      let tmp23 = memo;
    } else {
      let name;
      if (tmp9 != null) {
        name = tmp9.name;
      }
      if (null == name) {
        let intl2 = tmp(1112).intl;
        stringResult = intl2.string(memo(2999)["0MB2C6"]);
        tmp23 = memo;
      } else {
        let intl = tmp(1112).intl;
        const formatToPlainString = intl.formatToPlainString;
        if (tmp12) {
          let obj3 = { tierName: tmp9.name };
          stringResult = formatToPlainString(tmp21(3005).IPIZLu, obj3);
          tmp23 = tmp21;
        } else {
          const obj4 = { tierName: tmp9.name };
          stringResult = formatToPlainString(tmp21(2999).bwyQt8, obj4);
          tmp23 = tmp21;
        }
      }
    }
    const obj5 = { title: stringResult, subtitle: null, tiers: null, progressRing: null };
    let formatToPlainStringResult = null;
    if (null != tmp10) {
      formatToPlainStringResult = null;
      if (null != tmp11) {
        const intl4 = tmp(1112).intl;
        const obj6 = { count: tmp11, tierName: null };
        let str = tmp10.name;
        if (str == null) {
          str = "";
        }
        obj6.tierName = str;
        formatToPlainStringResult = intl4.formatToPlainString(tmp23(3005)["qJsqv/"], obj6);
      }
    }
    obj5.subtitle = formatToPlainStringResult;
    obj5.tiers = memo1;
    const obj7 = { percent: tmp(10275).getGiftingBadgeProgressPercent(sum, tmp9, tmp10), iconUrl: null };
    if (tmp9 == null) {
      tmp9 = tmp10;
    }
    let simple_icon_url1;
    if (tmp9 != null) {
      simple_icon_url1 = tmp9.simple_icon_url;
    }
    if (simple_icon_url1 == null) {
      simple_icon_url1 = simple_icon_url;
    }
    obj7.iconUrl = simple_icon_url1;
    obj5.progressRing = obj7;
    tmp19 = obj5;
    const tmpResult4 = tmp(10275);
  }
  return tmp19;
}
