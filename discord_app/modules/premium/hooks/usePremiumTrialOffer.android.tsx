// === Module 6218: usePremiumTrialOffer ===

// Module 6218 (usePremiumTrialOffer)
import useAndroidAndLegacyIOSPremiumTrialOfferCandidates from "useAndroidAndLegacyIOSPremiumTrialOfferCandidates" /* 6219 */;
import PaymentGatewayOfferNamesUtils from "PaymentGatewayOfferNamesUtils" /* 8801 */;
import GenericUserOffersAndroidExperimentDefault from "GenericUserOffersAndroidExperiment" /* 8802 */;
import usePlayStoreOfferIds from "usePlayStoreOfferIds" /* 8803 */;
import usePremiumTrialOfferCandidates from "usePremiumTrialOfferCandidates" /* 15658 */;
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