// discord_app/modules/premium/native/hooks/useDiscountedPremiumProductInfo.android.tsx
import PriceUtils from "../../../../utils/PriceUtils.tsx";
import PaymentGatewayOfferNamesUtils from "../PaymentGatewayOfferNamesUtils.android.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const CurrencyCodes = fn(1082).CurrencyCodes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/native/hooks/useDiscountedPremiumProductInfo.android.tsx");

export function useDiscountedPremiumProductInfo(premiumDiscountOffer, items3) {
  _require = premiumDiscountOffer;
  const discountedPremiumPlan = require("useDiscountedPremiumPlan").useDiscountedPremiumPlan(
    premiumDiscountOffer,
    items3,
  );
  discountedProduct = discountedPremiumPlan.discountedProduct;
  items = [premiumDiscountOffer, discountedProduct];
  const obj = require("useDiscountedPremiumPlan");
  return {
    discountedPlan: discountedPremiumPlan.discountedPlan,
    discountedProduct,
    discountedPriceString: noop.useMemo(() => {
      if (null != closure_0) {
        if (null != discountedProduct) {
          const discountPaymentGatewayOfferNames =
            PaymentGatewayOfferNamesUtils.getDiscountPaymentGatewayOfferNames(tmp);
          let tmp2;
          if (discountPaymentGatewayOfferNames != null) {
            tmp2 = discountPaymentGatewayOfferNames[discountedProduct.identifier];
          }
          closure_0 = tmp2;
          if (null == tmp2) {
            return null;
          } else {
            if (str2.toUpperCase() in CurrencyCodes) {
              let USD = discountedProduct.currencyCode.toLowerCase();
            } else {
              USD = tmp9.USD;
            }
            if (null != discountedProduct.subscriptionOffers) {
              const subscriptionOffers = discountedProduct.subscriptionOffers;
              const found = subscriptionOffers.find((offerId) => offerId.offerId === closure_0);
              if (null != found) {
                if (null != found.pricingPhases) {
                  if (found.pricingPhases.length > 0) {
                    const result = found.pricingPhases[0].price / 100;
                    return PriceUtils.formatPrice(result, USD, { convertToMajorUnits: false });
                  }
                }
              }
            }
            return null;
          }
        }
      }
      return null;
    }, items),
  };
}
