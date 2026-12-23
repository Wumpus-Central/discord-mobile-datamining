// === Module 6216: usePremiumTrialOffer ===

// Module 6216 (usePremiumTrialOffer)
import useAndroidAndLegacyIOSPremiumTrialOfferCandidates from "useAndroidAndLegacyIOSPremiumTrialOfferCandidates" /* 6217 */;
import PaymentGatewayOfferNamesUtils from "PaymentGatewayOfferNamesUtils" /* 8799 */;
import GenericUserOffersAndroidExperimentDefault from "GenericUserOffersAndroidExperiment" /* 8800 */;
import usePlayStoreOfferIds from "usePlayStoreOfferIds" /* 8801 */;
import usePremiumTrialOfferCandidates from "usePremiumTrialOfferCandidates" /* 15656 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/hooks/usePremiumTrialOffer.android.tsx");

export function usePremiumTrialOffer(arg0) {
  let androidAndLegacyIOSPremiumTrialOfferCandidates = useAndroidAndLegacyIOSPremiumTrialOfferCandidates.useAndroidAndLegacyIOSPremiumTrialOfferCandidates(arg0);
  const playStoreOfferIds = usePlayStoreOfferIds.usePlayStoreOfferIds();
  const premiumTrialOfferCandidates = usePremiumTrialOfferCandidates.usePremiumTrialOfferCandidates(undefined, undefined, GenericUserOffersAndroidExperimentDefault);
  if (null == premiumTrialOfferCandidates) {
    let tmp7 = premiumTrialOfferCandidates;
  } else {
    PaymentGatewayOfferNamesUtils;
    PaymentGatewayOfferNamesUtils;
    tmp7 = null;
  }
  if (tmp5Result.useConfig({ location: "usePremiumTrialOffer.android" }).enabled) {
    androidAndLegacyIOSPremiumTrialOfferCandidates = tmp7;
  }
  return androidAndLegacyIOSPremiumTrialOfferCandidates;
}