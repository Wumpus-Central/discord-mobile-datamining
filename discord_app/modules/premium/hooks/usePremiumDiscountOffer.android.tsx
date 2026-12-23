// === Module 8800: usePremiumDiscountOffer ===

// Module 8800 (usePremiumDiscountOffer)
import useStateFromStores from "useStateFromStores" /* 563 */;
import PremiumUtils from "PremiumUtils" /* 2183 */;
import PaymentGatewayOfferNamesUtils from "PaymentGatewayOfferNamesUtils" /* 8801 */;
import GenericUserOffersAndroidExperimentDefault from "GenericUserOffersAndroidExperiment" /* 8802 */;
import usePlayStoreOfferIds from "usePlayStoreOfferIds" /* 8803 */;
import useAndroidAndLegacyIOSPremiumDiscountOffer from "useAndroidAndLegacyIOSPremiumDiscountOffer" /* 8804 */;
import usePremiumDiscountOfferCandidates from "usePremiumDiscountOfferCandidates" /* 8806 */;
import UserStore from "UserStore" /* 1392 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/hooks/usePremiumDiscountOffer.android.tsx");

export function usePremiumDiscountOffer() {
  const playStoreOfferIds = usePlayStoreOfferIds.usePlayStoreOfferIds();
  let androidAndLegacyIOSPremiumDiscountOffer = useAndroidAndLegacyIOSPremiumDiscountOffer.useAndroidAndLegacyIOSPremiumDiscountOffer();
  items = [UserStore];
  const stateFromStores = useStateFromStores.useStateFromStores(items, () => PremiumUtils.isPremium(currentUser.getCurrentUser()));
  const premiumDiscountOfferCandidates = usePremiumDiscountOfferCandidates.usePremiumDiscountOfferCandidates(undefined, GenericUserOffersAndroidExperimentDefault);
  let tmp8 = premiumDiscountOfferCandidates;
  if (null != premiumDiscountOfferCandidates) {
    let tmp9 = null;
    if (!stateFromStores) {
      const tmpResult = PaymentGatewayOfferNamesUtils;
      let tmp10 = null;
      if (tmpResult.hasPlayStoreOffers(tmpResult2.getDiscountPaymentGatewayOfferNames(premiumDiscountOfferCandidates), playStoreOfferIds)) {
        tmp10 = premiumDiscountOfferCandidates;
      }
      tmp9 = tmp10;
      tmpResult2 = PaymentGatewayOfferNamesUtils;
    }
    tmp8 = tmp9;
  }
  if (tmp6Result.useConfig({ location: "usePremiumDiscountOffer.android" }).enabled) {
    androidAndLegacyIOSPremiumDiscountOffer = tmp8;
  }
  return androidAndLegacyIOSPremiumDiscountOffer;
}