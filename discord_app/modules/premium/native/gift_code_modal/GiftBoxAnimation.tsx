// === Module 11804: GiftBoxAnimation ===

// Module 11804 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod5978 from "module_5978" /* 5978 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6605 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;

const require = globalThis.__r;

require = fn;
const PremiumGiftStyles = fn(1391).PremiumGiftStyles;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/gift_code_modal/GiftBoxAnimation.tsx");

export default function GiftBoxAnimation(giftStyle) {
  giftStyle = giftStyle.giftStyle;
  initialize;
  [][0] = AccessibilityStore;
  if (null == giftStyle) {
    return null;
  } else {
    const match = _mod5978.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532")).with(PremiumGiftStyles.COFFEE, () => require("module_10541"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532")).with(PremiumGiftStyles.COFFEE, () => require("module_10541")).with(PremiumGiftStyles.CHEST, () => require("module_10538"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532")).with(PremiumGiftStyles.COFFEE, () => require("module_10541")).with(PremiumGiftStyles.CHEST, () => require("module_10538")).with(PremiumGiftStyles.CAKE, () => require("module_10535"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532")).with(PremiumGiftStyles.COFFEE, () => require("module_10541")).with(PremiumGiftStyles.CHEST, () => require("module_10538")).with(PremiumGiftStyles.CAKE, () => require("module_10535")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10544"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532")).with(PremiumGiftStyles.COFFEE, () => require("module_10541")).with(PremiumGiftStyles.CHEST, () => require("module_10538")).with(PremiumGiftStyles.CAKE, () => require("module_10535")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10544")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10547"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532")).with(PremiumGiftStyles.COFFEE, () => require("module_10541")).with(PremiumGiftStyles.CHEST, () => require("module_10538")).with(PremiumGiftStyles.CAKE, () => require("module_10535")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10544")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10547")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10550"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532")).with(PremiumGiftStyles.COFFEE, () => require("module_10541")).with(PremiumGiftStyles.CHEST, () => require("module_10538")).with(PremiumGiftStyles.CAKE, () => require("module_10535")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10544")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10547")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10550")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10553"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532")).with(PremiumGiftStyles.COFFEE, () => require("module_10541")).with(PremiumGiftStyles.CHEST, () => require("module_10538")).with(PremiumGiftStyles.CAKE, () => require("module_10535")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10544")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10547")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10550")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10553")).otherwise(() => require("module_10532")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11805")).with(PremiumGiftStyles.BOX, () => require("module_11806")).with(PremiumGiftStyles.CUP, () => require("module_11807")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10532")).with(PremiumGiftStyles.COFFEE, () => require("module_10541")).with(PremiumGiftStyles.CHEST, () => require("module_10538")).with(PremiumGiftStyles.CAKE, () => require("module_10535")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10544")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10547")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10550")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10553")).otherwise(() => require("module_10532")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};