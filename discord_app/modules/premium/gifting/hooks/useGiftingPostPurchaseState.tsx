// discord_app/modules/premium/gifting/hooks/useGiftingPostPurchaseState.tsx
import GiftingPromotionPlanEligibility from "../utils/promotions/GiftingPromotionPlanEligibility.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
let closure_3 = [];
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPostPurchaseState.tsx");

export function useGiftingPostPurchaseState(isRecurringGift) {
  ({ location: _location, trackExposure } = isRecurringGift);
  if (trackExposure === undefined) {
    trackExposure = true;
  }
  ({ isDMGift, hasOrbsReward } = isRecurringGift);
  if (hasOrbsReward === undefined) {
    hasOrbsReward = false;
  }
  let flag = isRecurringGift.isRecurringGift;
  if (flag === undefined) {
    flag = false;
  }
  const planId = isRecurringGift.planId;
  const selectedRewardSkuIds = isRecurringGift.selectedRewardSkuIds;
  const prePurchaseGiftingBadgeProgress = isRecurringGift.prePurchaseGiftingBadgeProgress;
  const quantity = isRecurringGift.quantity;
  isDMGift = undefined;
  let enabled;
  if (isDMGift) {
    isDMGift = !hasOrbsReward;
  }
  if (isDMGift) {
    isDMGift = !flag;
  }
  const GiftingPostPurchaseModalExperiment = planId(selectedRewardSkuIds[1]).GiftingPostPurchaseModalExperiment;
  let combined = _location;
  if (!isDMGift) {
    const _HermesInternal = HermesInternal;
    combined = "" + _location + "-DISABLED";
  }
  enabled = GiftingPostPurchaseModalExperiment.useConfig(
    { location: combined },
    { autoTrackExposure: trackExposure },
  ).enabled;
  items = [enabled, isDMGift, planId, selectedRewardSkuIds, prePurchaseGiftingBadgeProgress, quantity];
  return prePurchaseGiftingBadgeProgress.useMemo(() => {
    if (enabled) {
      if (isDMGift) {
        if (null != prePurchaseGiftingBadgeProgress) {
          let tmp8 = null;
          if (null != prePurchaseGiftingBadgeProgress) {
            const obj2 = { prePurchaseProgress: prePurchaseGiftingBadgeProgress, quantity };
            tmp8 = obj2;
          }
          const obj3 = { badgeProgress: tmp8, claimedRewardSkuIds: arr };
          let tmp7 = obj3;
        } else {
          tmp7 = null;
        }
        return tmp7;
      }
    }
    return null;
  }, items);
}
