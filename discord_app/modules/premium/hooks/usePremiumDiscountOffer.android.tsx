// discord_app/modules/premium/hooks/usePremiumDiscountOffer.android.tsx
import useStateFromStores from "../../../../discord_common/js/packages/flux/useStateFromStores.tsx";
import PremiumUtils from "../../../utils/PremiumUtils.tsx";
import PaymentGatewayOfferNamesUtils from "../native/PaymentGatewayOfferNamesUtils.android.tsx";
import GenericUserOffersAndroidExperimentDefault from "../experiments/GenericUserOffersAndroidExperiment.tsx";
import usePlayStoreOfferIds from "../native/hooks/usePlayStoreOfferIds.android.tsx";
import useAndroidAndLegacyIOSPremiumDiscountOffer from "useAndroidAndLegacyIOSPremiumDiscountOffer.native.tsx";
import usePremiumDiscountOfferCandidates from "usePremiumDiscountOfferCandidates.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/hooks/usePremiumDiscountOffer.android.tsx");

export function usePremiumDiscountOffer() {
  const playStoreOfferIds = usePlayStoreOfferIds.usePlayStoreOfferIds();
  let androidAndLegacyIOSPremiumDiscountOffer =
    useAndroidAndLegacyIOSPremiumDiscountOffer.useAndroidAndLegacyIOSPremiumDiscountOffer();
  items = [UserStore];
  const stateFromStores = useStateFromStores.useStateFromStores(items, () =>
    PremiumUtils.isPremium(currentUser.getCurrentUser()),
  );
  const premiumDiscountOfferCandidates = usePremiumDiscountOfferCandidates.usePremiumDiscountOfferCandidates(
    undefined,
    GenericUserOffersAndroidExperimentDefault,
  );
  let tmp8 = premiumDiscountOfferCandidates;
  if (null != premiumDiscountOfferCandidates) {
    let tmp9 = null;
    if (!stateFromStores) {
      const tmpResult = PaymentGatewayOfferNamesUtils;
      let tmp10 = null;
      if (
        tmpResult.hasPlayStoreOffers(
          tmpResult2.getDiscountPaymentGatewayOfferNames(premiumDiscountOfferCandidates),
          playStoreOfferIds,
        )
      ) {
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
