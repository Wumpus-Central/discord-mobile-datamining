// discord_app/modules/premium/hooks/usePremiumTrialOffer.android.tsx
import useAndroidAndLegacyIOSPremiumTrialOfferCandidates from "useAndroidAndLegacyIOSPremiumTrialOfferCandidates.native.tsx";
import PaymentGatewayOfferNamesUtils from "../native/PaymentGatewayOfferNamesUtils.android.tsx";
import GenericUserOffersAndroidExperimentDefault from "../experiments/GenericUserOffersAndroidExperiment.tsx";
import usePlayStoreOfferIds from "../native/hooks/usePlayStoreOfferIds.android.tsx";
import usePremiumTrialOfferCandidates from "usePremiumTrialOfferCandidates.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/premium/hooks/usePremiumTrialOffer.android.tsx");

export function usePremiumTrialOffer(arg0) {
  let androidAndLegacyIOSPremiumTrialOfferCandidates =
    useAndroidAndLegacyIOSPremiumTrialOfferCandidates.useAndroidAndLegacyIOSPremiumTrialOfferCandidates(arg0);
  const playStoreOfferIds = usePlayStoreOfferIds.usePlayStoreOfferIds();
  const premiumTrialOfferCandidates = usePremiumTrialOfferCandidates.usePremiumTrialOfferCandidates(
    undefined,
    undefined,
    GenericUserOffersAndroidExperimentDefault,
  );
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
