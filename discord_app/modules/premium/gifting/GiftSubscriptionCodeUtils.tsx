// === Module 5965: GiftSubscriptionCodeUtils ===

// Module 5965 (GiftSubscriptionCodeUtils)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/GiftSubscriptionCodeUtils.tsx");

export function isPendingGiftSubscriptionCode(giftCode) {
  return null != giftCode.giftSubscriptionAgreement;
}
export function needsGiftSubscriptionAgreement(isSubscription) {
  let tmp = null != isSubscription && isSubscription.isSubscription;
  if (tmp) {
    tmp = undefined === isSubscription.giftSubscriptionAgreement;
  }
  return tmp;
}
export function getIsRecurringGiftForAnalytics(giftCode) {
  let isSubscription = giftCode.isSubscription;
  if (isSubscription) {
    let tmp3 = null;
    if (undefined !== giftCode.giftSubscriptionAgreement) {
      tmp3 = null != giftCode.giftSubscriptionAgreement;
    }
    isSubscription = tmp3;
  }
  return isSubscription;
}