// discord_app/modules/premium/promotions/PromotionsHooks.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import PromotionUtils from "PromotionUtils.tsx";
import PromotionsActionCreators from "PromotionsActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import PromotionsStore from "PromotionsStore.tsx";

const PromotionsActionCreatorsDefault = PromotionsActionCreators;

require = fn;
function useEligibleActiveOutboundPromotions(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.includeClaimedPromotions;
  if (flag === undefined) {
    flag = false;
  }
  let stateFromStores;
  items = [PromotionsStore];
  const stateFromStoresArray = flag(stateFromStores[4]).useStateFromStoresArray(
    items,
    () => PromotionsStore.outboundPromotions,
  );
  const obj2 = flag(stateFromStores[4]);
  const items1 = [PromotionsStore];
  stateFromStores = flag(stateFromStores[4]).useStateFromStores(
    items1,
    () => PromotionsStore.consumedInboundPromotionId,
  );
  const obj3 = flag(stateFromStores[4]);
  const items2 = [PromotionsStore];
  const stateFromStores1 = flag(stateFromStores[4]).useStateFromStores(
    items2,
    () => PromotionsStore.claimedOutboundPromotionCodes,
  );
  const items3 = [stateFromStoresArray, stateFromStores, stateFromStores1, flag];
  return stateFromStores1.useMemo(() => {
    set = null;
    if (set) {
      const _Set = Set;
      set = new Set(stateFromStores1.map((promotion) => promotion.promotion.id));
    }
    return stateFromStoresArray.filter((id) => {
      let tmp = id.id !== stateFromStores;
      if (tmp) {
        let result1 = PromotionUtils.shouldShowOutboundPromotionOnPlatform(id);
        if (result1) {
          const result = PromotionUtils.isDedicatedSurfacePromotion(id);
          flag = !result;
          if (!result) {
            flag = true;
            if (set != null) {
              const hasItem = set.has(id.id);
              flag = true;
            }
          }
          result1 = flag;
          const tmp2Result = PromotionUtils;
        }
        tmp = result1;
      }
      return tmp;
    });
  }, items3);
}
const PremiumTypes = fn(1394).PremiumTypes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/promotions/PromotionsHooks.tsx");

export { useEligibleActiveOutboundPromotions };
export function useOutboundPromotions() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.retainSuccessfulCodes;
  if (flag === undefined) {
    flag = false;
  }
  dependencyMap = undefined;
  let stateFromStores2;
  let activeOutboundPromotions;
  items = [PromotionsStore];
  const stateFromStores = flag(504).useStateFromStores(items, () => PromotionsStore.lastFetchedActivePromotions);
  let obj2 = flag(504);
  const items1 = [activeOutboundPromotions];
  const stateFromStores1 = flag(504).useStateFromStores(items1, () => activeOutboundPromotions.getCurrentUser());
  let obj3 = flag(504);
  let obj4 = stateFromStores(2183);
  const isPremiumExactlyResult = stateFromStores(2183).isPremiumExactly(stateFromStores1, PremiumTypes.TIER_2);
  const isPremiumResult = stateFromStores(2183).isPremium(stateFromStores1);
  let tmp8 = !isPremiumResult;
  if (isPremiumResult) {
    tmp8 = isPremiumExactlyResult;
  }
  dependencyMap = tmp8;
  const obj5 = stateFromStores(2183);
  const items2 = [PromotionsStore];
  const items3 = [flag];
  stateFromStores2 = flag(504).useStateFromStores(
    items2,
    () => {
      let prop = null;
      if (flag) {
        prop = PromotionsStore.lastSuccessfulClaimedOutboundPromotionCodes;
      }
      if (prop == null) {
        prop = PromotionsStore.claimedOutboundPromotionCodes;
      }
      return prop;
    },
    items3,
  );
  const tmpResult = flag(504);
  const items4 = [PromotionsStore];
  let promotionsLoaded = flag(504).useStateFromStores(
    items4,
    () => PromotionsStore.claimedOutboundPromotionCodesLoaded,
  );
  const items5 = [stateFromStores];
  const effect = stateFromStores2.useEffect(() => {
    if (null != stateFromStores) {
      const result = PromotionsActionCreatorsDefault.markOutboundPromotionsSeen();
    }
  }, items5);
  const items6 = [stateFromStores, tmp8];
  const effect1 = stateFromStores2.useEffect(() => {
    let tmp = c2;
    if (c2) {
      tmp = null == stateFromStores;
    }
    if (tmp) {
      const activePromotions = PromotionsActionCreatorsDefault.fetchActivePromotions();
    }
  }, items6);
  const effect2 = stateFromStores2.useEffect(() => {
    const claimedOutboundPromotionCodes = stateFromStores(_undefined[7]).fetchClaimedOutboundPromotionCodes();
  }, []);
  const items7 = [stateFromStores2];
  const claimedOutboundPromotionCodeMap = stateFromStores2.useMemo(
    () => PromotionUtils.getClaimedOutboundPromotionCodeMap(stateFromStores2),
    items7,
  );
  activeOutboundPromotions = useEligibleActiveOutboundPromotions({ includeClaimedPromotions: true });
  const items8 = [activeOutboundPromotions, stateFromStores2];
  const claimedEndedOutboundPromotions = stateFromStores2.useMemo(() => {
    set = new Set(activeOutboundPromotions.map((id) => id.id));
    return stateFromStores2.filter((promotion) => {
      promotion = promotion.promotion;
      const hasItem = set.has(promotion.id);
      let result = !hasItem;
      if (!hasItem) {
        const obj2 = { promotionType: promotion.promotionType };
        result = false === flag(9893).isRecurringPromotion(obj2);
        const obj = flag(9893);
      }
      if (result) {
        result = !flag(9893).isDedicatedSurfacePromotion(promotion);
        const obj3 = flag(9893);
      }
      if (result) {
        result = flag(9893).shouldShowOutboundPromotionOnPlatform(promotion);
        const obj4 = flag(9893);
      }
      return result;
    });
  }, items8);
  if (promotionsLoaded) {
    let tmp17 = !tmp8;
    if (tmp8) {
      tmp17 = null != stateFromStores;
    }
    promotionsLoaded = tmp17;
  }
  return {
    promotionsLoaded,
    activeOutboundPromotions,
    claimedEndedOutboundPromotions,
    claimedOutboundPromotionCodeMap,
  };
}
export function useUnseenOutboundPromotions() {
  items = [PromotionsStore];
  stateFromStores = stateFromStores(504).useStateFromStores(
    items,
    () => PromotionsStore.lastSeenOutboundPromotionStartDate,
  );
  const tmp2 = useEligibleActiveOutboundPromotions();
  closure_1 = tmp2;
  const items1 = [tmp2, stateFromStores];
  const memo = noop.useMemo(() => {
    if (null == stateFromStores) {
      let found = closure_1;
    } else {
      found = closure_1.filter((startDate) => {
        const date = new Date(startDate.startDate);
        return date > new Date(stateFromStores);
      });
    }
    return found;
  }, items1);
  return memo.filter((item) => stateFromStores(dependencyMap[5]).shouldShowOutboundPromotionOnPlatform(item));
}
export function useHasActiveBogoPromotion() {
  const effect = noop.useEffect(() => {
    const result = PromotionsActionCreators.maybeFetchActivePromotions();
  }, []);
  items = [PromotionsStore];
  return initialize.useStateFromStores(items, () => PromotionsStore.hasActiveBogoRewardPromotion());
}
