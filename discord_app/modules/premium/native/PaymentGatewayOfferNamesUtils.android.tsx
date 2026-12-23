// discord_app/modules/premium/native/PaymentGatewayOfferNamesUtils.android.tsx
import ProductIds from "ProductIds.android.tsx";
import GenericUserOffersAndroidExperiment from "../experiments/GenericUserOffersAndroidExperiment.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/premium/native/PaymentGatewayOfferNamesUtils.android.tsx");

export function getTrialPaymentGatewayOfferNames(premiumTrialOfferCandidates) {
  let isGeneric = premiumTrialOfferCandidates.isGeneric;
  if (isGeneric) {
    isGeneric = GenericUserOffersAndroidExperiment.isGenericOffersAndroidEnabled("PaymentGatewayOfferNames");
  }
  if (isGeneric) {
    let paymentGatewayOfferNames = premiumTrialOfferCandidates.paymentGatewayOfferNames;
  } else {
    paymentGatewayOfferNames = ProductIds.TrialIdToProductOfferId[premiumTrialOfferCandidates.trialId];
  }
  return paymentGatewayOfferNames;
}
export function getDiscountPaymentGatewayOfferNames(premiumDiscountOfferCandidates) {
  let isGeneric = premiumDiscountOfferCandidates.isGeneric;
  if (isGeneric) {
    isGeneric = GenericUserOffersAndroidExperiment.isGenericOffersAndroidEnabled("PaymentGatewayOfferNames");
  }
  if (isGeneric) {
    let paymentGatewayOfferNames = premiumDiscountOfferCandidates.paymentGatewayOfferNames;
  } else {
    paymentGatewayOfferNames = ProductIds.DiscountIdToProductOfferId[premiumDiscountOfferCandidates.discountId];
  }
  return paymentGatewayOfferNames;
}
export function hasPlayStoreOffers(discountPaymentGatewayOfferNames, playStoreOfferIds) {
  let obj = discountPaymentGatewayOfferNames;
  if (discountPaymentGatewayOfferNames == null) {
    obj = {};
  }
  const values = Object.values(obj);
  return values.length > 0 && values.every((item) => playStoreOfferIds.has(item));
}
