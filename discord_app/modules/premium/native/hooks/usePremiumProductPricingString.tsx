// === Module 10708: usePremiumProductPricingString ===

// Module 10708 (usePremiumProductPricingString)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import PremiumUtils from "PremiumUtils" /* 2183 */;
import usePremiumPlanPriceDefault from "usePremiumPlanPrice" /* 10331 */;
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