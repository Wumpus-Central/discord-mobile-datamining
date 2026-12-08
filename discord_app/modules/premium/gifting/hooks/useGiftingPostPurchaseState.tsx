// === Module 13891: useGiftingPostPurchaseState ===

// Module 13891 (useGiftingPostPurchaseState)
import noop from "module_19" /* 19 */;

const require = fn;
let closure_3 = [];
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPostPurchaseState.tsx");

export function useGiftingPostPurchaseState(quantity) {
  ({ selectedRewardSkuIds, prePurchaseGiftingBadgeProgress } = quantity);
  quantity = quantity.quantity;
  selectedRewardSkuIds = undefined;
  if (!obj.isPlanEligibleForGiftingPromotion(quantity.planId)) {
    selectedRewardSkuIds = closure_3;
  }
  items = [selectedRewardSkuIds, prePurchaseGiftingBadgeProgress, quantity];
  return noop.useMemo(() => {
    let tmp2 = null;
    if (null != prePurchaseGiftingBadgeProgress) {
      const obj = { prePurchaseProgress: tmp, quantity };
      tmp2 = obj;
    }
    return { badgeProgress: tmp2, claimedRewardSkuIds: selectedRewardSkuIds };
  }, items);
}