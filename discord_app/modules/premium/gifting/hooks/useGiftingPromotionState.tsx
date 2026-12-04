// discord_app/modules/premium/gifting/hooks/useGiftingPromotionState.tsx
import maybeFetchUserProfileDefault from "../../../user_profile/maybeFetchUserProfile.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import CollectiblesCategoryStore from "../../../collectibles/CollectiblesCategoryStore.tsx";
import PromotionsStore from "../../promotions/PromotionsStore.tsx";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPromotionState.tsx");

export function useGiftingPromotionState(claimedRewardSkuIds) {
  claimedRewardSkuIds = claimedRewardSkuIds.claimedRewardSkuIds;
  const currentUserId = claimedRewardSkuIds.currentUserId;
  let stateFromStoresArray;
  let memo;
  let equippedCollectibleSkuIds;
  items = [equippedCollectibleSkuIds];
  stateFromStoresArray = claimedRewardSkuIds(stateFromStoresArray[3]).useStateFromStoresArray(items, () =>
    equippedCollectibleSkuIds.getGiftPromotionRewardSkuIds(),
  );
  let obj = claimedRewardSkuIds(stateFromStoresArray[3]);
  const items1 = [equippedCollectibleSkuIds];
  const stateFromStores = claimedRewardSkuIds(stateFromStoresArray[3]).useStateFromStores(items1, () => {
    const giftPromotion = equippedCollectibleSkuIds.getGiftPromotion();
    let endDate;
    if (giftPromotion != null) {
      endDate = giftPromotion.endDate;
    }
    return endDate;
  });
  const obj2 = claimedRewardSkuIds(stateFromStoresArray[3]);
  const isLimitedOfferExpired = claimedRewardSkuIds(stateFromStoresArray[4]).useIsLimitedOfferExpired(stateFromStores);
  const GiftPromotionReminderExperiment = claimedRewardSkuIds(stateFromStoresArray[5]).GiftPromotionReminderExperiment;
  const obj3 = claimedRewardSkuIds(stateFromStoresArray[4]);
  const items2 = [stateFromStoresArray, claimedRewardSkuIds];
  const tickingFormattedLimitedOfferTimeLeft = claimedRewardSkuIds(
    stateFromStoresArray[4],
  ).useTickingFormattedLimitedOfferTimeLeft(
    stateFromStores,
    GiftPromotionReminderExperiment.useConfig({ location: "GiftingPostPurchasePromoSection" }).enabled,
  );
  memo = memo.useMemo(() => {
    items = [...claimedRewardSkuIds];
    return Array.from(new Set(items));
  }, items2);
  const obj4 = claimedRewardSkuIds(stateFromStoresArray[4]);
  const fetchCollectiblesProducts = claimedRewardSkuIds(stateFromStoresArray[6]).useFetchCollectiblesProducts(memo);
  const obj5 = claimedRewardSkuIds(stateFromStoresArray[6]);
  const purchases = claimedRewardSkuIds(stateFromStoresArray[7]).useFetchPurchases(true).purchases;
  const items3 = [currentUserId];
  const effect = memo.useEffect(() => {
    maybeFetchUserProfileDefault(currentUserId);
  }, items3);
  const obj6 = claimedRewardSkuIds(stateFromStoresArray[7]);
  equippedCollectibleSkuIds = claimedRewardSkuIds(stateFromStoresArray[9]).useEquippedCollectibleSkuIds(
    currentUserId,
    undefined,
  );
  const obj7 = claimedRewardSkuIds(stateFromStoresArray[9]);
  const items4 = [purchases];
  const items5 = [memo];
  const stateFromStoresArray1 = claimedRewardSkuIds(stateFromStoresArray[3]).useStateFromStoresArray(
    items4,
    () => {
      const mapped = memo.map((item) => product.getProduct(item));
      return mapped.filter((item) => null != item);
    },
    items5,
  );
  const obj9 = {
    rewards: null,
    earnedCount: memo.filter((item) => {
      let hasItem = claimedRewardSkuIds.includes(item);
      if (!hasItem) {
        hasItem = null != purchases.get(item);
      }
      return hasItem;
    }).length,
    totalCount: memo.length,
    isPromotionActive: null != stateFromStores && !isLimitedOfferExpired,
    timeRemaining: tickingFormattedLimitedOfferTimeLeft,
  };
  const items6 = [stateFromStoresArray1, claimedRewardSkuIds, purchases, equippedCollectibleSkuIds];
  obj9.rewards = memo.useMemo(() => {
    const mapped = stateFromStoresArray1.map((product) => {
      let tmp = null != purchases.get(product.skuId);
      let hasItem = tmp;
      if (!tmp) {
        hasItem = claimedRewardSkuIds.includes(product.skuId);
      }
      let hasItem1 = equippedCollectibleSkuIds.includes(product.skuId);
      if (!hasItem1) {
        let everyResult = product.items.length > 0;
        if (everyResult) {
          items = product.items;
          everyResult = items.every((skuId) => closure_1_5.includes(skuId.skuId));
        }
        hasItem1 = everyResult;
      }
      const obj = { product, isUnlocked: hasItem, isPending: null, isEquipped: null };
      if (hasItem) {
        hasItem = !tmp;
      }
      obj.isPending = hasItem;
      if (tmp) {
        tmp = hasItem1;
      }
      obj.isEquipped = tmp;
      return obj;
    });
    return mapped.sort((isUnlocked, isUnlocked2) => Number(isUnlocked2.isUnlocked) - Number(isUnlocked.isUnlocked));
  }, items6);
  return obj9;
}
