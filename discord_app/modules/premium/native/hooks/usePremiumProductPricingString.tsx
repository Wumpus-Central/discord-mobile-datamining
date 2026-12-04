// === Module 10345: usePremiumProductPricingString ===

// Module 10345 (usePremiumProductPricingString)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import PremiumUtils from "PremiumUtils" /* 2178 */;
import usePremiumPlanPriceDefault from "usePremiumPlanPrice" /* 10066 */;
import size from "module_2" /* 2 */;

const PRICE_PLACEHOLDER = PremiumConstants.PRICE_PLACEHOLDER;
const result = size.fileFinishedImporting("modules/premium/native/hooks/usePremiumProductPricingString.tsx");

export default function usePremiumProductPricingString(premiumType, planInterval) {
  const tmp = usePremiumPlanPriceDefault;
  const tmpResult = tmp(PremiumUtils.getPlanIdForPremiumType(premiumType, planInterval), { isGift: true });
  let priceString;
  if (tmpResult != null) {
    priceString = tmpResult.priceString;
  }
  if (priceString == null) {
    priceString = PRICE_PLACEHOLDER;
  }
  return priceString;
};