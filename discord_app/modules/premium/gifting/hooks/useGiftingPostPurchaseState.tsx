// discord_app/modules/premium/gifting/hooks/useGiftingPostPurchaseState.tsx
import GiftingPostPurchaseModalExperiment2 from "../experiments/GiftingPostPurchaseModalExperiment.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
let closure_3 = [];
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPostPurchaseState.tsx");

export function useGiftingPostPurchaseState(location) {
  let flag = location.trackExposure;
  if (flag === undefined) {
    flag = true;
  }
  ({ isDMGift, hasOrbsReward } = location);
  if (hasOrbsReward === undefined) {
    hasOrbsReward = false;
  }
  let flag2 = location.isRecurringGift;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ selectedRewardSkuIds, prePurchaseGiftingBadgeProgress } = location);
  const quantity = location.quantity;
  selectedRewardSkuIds = undefined;
  isDMGift = undefined;
  let enabled;
  if (!obj.isPlanEligibleForGiftingPromotion(location.planId)) {
    selectedRewardSkuIds = closure_3;
  }
  if (isDMGift) {
    isDMGift = !hasOrbsReward;
  }
  if (isDMGift) {
    isDMGift = !flag2;
  }
  if (isDMGift) {
    let tmp4 = null != prePurchaseGiftingBadgeProgress;
    if (!tmp4) {
      tmp4 = selectedRewardSkuIds.length > 0;
    }
    isDMGift = tmp4;
  }
  const GiftingPostPurchaseModalExperiment = GiftingPostPurchaseModalExperiment2.GiftingPostPurchaseModalExperiment;
  if (flag) {
    flag = isDMGift;
  }
  enabled = GiftingPostPurchaseModalExperiment.useConfig(
    { location: location.location },
    { autoTrackExposure: flag },
  ).enabled;
  items = [enabled, isDMGift, selectedRewardSkuIds, prePurchaseGiftingBadgeProgress, quantity];
  return noop.useMemo(() => {
    let tmp = null;
    if (enabled) {
      tmp = null;
      if (isDMGift) {
        let tmp4 = null;
        if (null != prePurchaseGiftingBadgeProgress) {
          const obj = { prePurchaseProgress: tmp3, quantity };
          tmp4 = obj;
        }
        const obj2 = { badgeProgress: tmp4, claimedRewardSkuIds: selectedRewardSkuIds };
        tmp = obj2;
      }
    }
    return tmp;
  }, items);
}
