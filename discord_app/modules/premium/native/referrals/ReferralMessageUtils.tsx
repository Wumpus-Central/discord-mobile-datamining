// === Module 12887: ReferralMessageUtils ===

// Module 12887 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import UserOfferStore from "UserOfferStore" /* 6221 */;

const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/native/referrals/ReferralMessageUtils.tsx");

export function canOpenPremiumPlanDirectlyForReferralTrial() {
  const premiumTypeSubscription = SubscriptionStore.getPremiumTypeSubscription(false);
  let result = SubscriptionStore.hasFetchedSubscriptions();
  if (result) {
    result = null == premiumTypeSubscription;
  }
  if (result) {
    result = !isFetchingOfferResult;
  }
  return result;
}