// === Module 12140: ReferralMessageUtils ===

// Module 12140 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2182 */;
import UserOfferStore from "UserOfferStore" /* 5965 */;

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