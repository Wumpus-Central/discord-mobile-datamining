// === Module 10023: MobileRoadblockCtaUtils ===

// Module 10023 (MobileRoadblockCtaUtils)
import util from "util" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import PremiumUtils from "PremiumUtils" /* 2178 */;
import getTrialCtaOverride from "getTrialCtaOverride" /* 10024 */;
import size from "module_2" /* 2 */;

const PremiumSubscriptionSKUs = PremiumConstants.PremiumSubscriptionSKUs;
let result = size.fileFinishedImporting("modules/premium/roadblocks/native/utils/MobileRoadblockCtaUtils.tsx");

export function getMobileRoadblockButtonText(arg0) {
  ({ subscriptionTier, trialOffer, discountOffer } = arg0);
  let isReferralTrial;
  if (trialOffer != null) {
    isReferralTrial = trialOffer.isReferralTrial;
  }
  if (true === isReferralTrial) {
    return getTrialCtaOverride.getTrialCtaOverride(trialOffer, subscriptionTier);
  } else if (subscriptionTier !== PremiumSubscriptionSKUs.TIER_2) {
    return null;
  } else if (null != discountOffer) {
    const intl = util.intl;
    const obj3 = { percent: discountOffer.discount.amount };
    return intl.formatToPlainString(util.t.bkQ4bH, obj3);
  } else {
    let subscriptionTrial;
    if (trialOffer != null) {
      subscriptionTrial = trialOffer.subscriptionTrial;
    }
    let result = null;
    if (null != subscriptionTrial) {
      result = null;
      if (subscriptionTrial.skuId === subscriptionTier) {
        ({ interval: obj2.intervalType, intervalCount: obj2.intervalCount } = subscriptionTrial);
        result = PremiumUtils.formatTrialCtaIntervalDuration({ intervalType: null, intervalCount: null });
        const obj6 = { intervalType: null, intervalCount: null };
      }
    }
    return result;
  }
}