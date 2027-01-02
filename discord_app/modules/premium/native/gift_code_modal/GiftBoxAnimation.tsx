// === Module 12536: GiftBoxAnimation ===

// Module 12536 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6179 from "module_6179" /* 6179 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6809 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;

const require = globalThis.__r;

require = fn;
const PremiumGiftStyles = fn(1394).PremiumGiftStyles;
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
    const match = _mod6179.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785")).with(PremiumGiftStyles.COFFEE, () => require("module_10794"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785")).with(PremiumGiftStyles.COFFEE, () => require("module_10794")).with(PremiumGiftStyles.CHEST, () => require("module_10791"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785")).with(PremiumGiftStyles.COFFEE, () => require("module_10794")).with(PremiumGiftStyles.CHEST, () => require("module_10791")).with(PremiumGiftStyles.CAKE, () => require("module_10788"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785")).with(PremiumGiftStyles.COFFEE, () => require("module_10794")).with(PremiumGiftStyles.CHEST, () => require("module_10791")).with(PremiumGiftStyles.CAKE, () => require("module_10788")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10797"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785")).with(PremiumGiftStyles.COFFEE, () => require("module_10794")).with(PremiumGiftStyles.CHEST, () => require("module_10791")).with(PremiumGiftStyles.CAKE, () => require("module_10788")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10797")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10800"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785")).with(PremiumGiftStyles.COFFEE, () => require("module_10794")).with(PremiumGiftStyles.CHEST, () => require("module_10791")).with(PremiumGiftStyles.CAKE, () => require("module_10788")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10797")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10800")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10803"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785")).with(PremiumGiftStyles.COFFEE, () => require("module_10794")).with(PremiumGiftStyles.CHEST, () => require("module_10791")).with(PremiumGiftStyles.CAKE, () => require("module_10788")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10797")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10800")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10803")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10806"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785")).with(PremiumGiftStyles.COFFEE, () => require("module_10794")).with(PremiumGiftStyles.CHEST, () => require("module_10791")).with(PremiumGiftStyles.CAKE, () => require("module_10788")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10797")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10800")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10803")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10806")).otherwise(() => require("module_10785")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12537")).with(PremiumGiftStyles.BOX, () => require("module_12538")).with(PremiumGiftStyles.CUP, () => require("module_12539")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10785")).with(PremiumGiftStyles.COFFEE, () => require("module_10794")).with(PremiumGiftStyles.CHEST, () => require("module_10791")).with(PremiumGiftStyles.CAKE, () => require("module_10788")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10797")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10800")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10803")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10806")).otherwise(() => require("module_10785")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};