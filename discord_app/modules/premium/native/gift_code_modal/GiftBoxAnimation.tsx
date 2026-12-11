// === Module 11842: GiftBoxAnimation ===

// Module 11842 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6012 from "module_6012" /* 6012 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6639 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5239 */;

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
    const match = _mod6012.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568")).with(PremiumGiftStyles.COFFEE, () => require("module_10577"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568")).with(PremiumGiftStyles.COFFEE, () => require("module_10577")).with(PremiumGiftStyles.CHEST, () => require("module_10574"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568")).with(PremiumGiftStyles.COFFEE, () => require("module_10577")).with(PremiumGiftStyles.CHEST, () => require("module_10574")).with(PremiumGiftStyles.CAKE, () => require("module_10571"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568")).with(PremiumGiftStyles.COFFEE, () => require("module_10577")).with(PremiumGiftStyles.CHEST, () => require("module_10574")).with(PremiumGiftStyles.CAKE, () => require("module_10571")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10580"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568")).with(PremiumGiftStyles.COFFEE, () => require("module_10577")).with(PremiumGiftStyles.CHEST, () => require("module_10574")).with(PremiumGiftStyles.CAKE, () => require("module_10571")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10583"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568")).with(PremiumGiftStyles.COFFEE, () => require("module_10577")).with(PremiumGiftStyles.CHEST, () => require("module_10574")).with(PremiumGiftStyles.CAKE, () => require("module_10571")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10583")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10586"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568")).with(PremiumGiftStyles.COFFEE, () => require("module_10577")).with(PremiumGiftStyles.CHEST, () => require("module_10574")).with(PremiumGiftStyles.CAKE, () => require("module_10571")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10583")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10586")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10589"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568")).with(PremiumGiftStyles.COFFEE, () => require("module_10577")).with(PremiumGiftStyles.CHEST, () => require("module_10574")).with(PremiumGiftStyles.CAKE, () => require("module_10571")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10583")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10586")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10589")).otherwise(() => require("module_10568")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11843")).with(PremiumGiftStyles.BOX, () => require("module_11844")).with(PremiumGiftStyles.CUP, () => require("module_11845")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10568")).with(PremiumGiftStyles.COFFEE, () => require("module_10577")).with(PremiumGiftStyles.CHEST, () => require("module_10574")).with(PremiumGiftStyles.CAKE, () => require("module_10571")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10583")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10586")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10589")).otherwise(() => require("module_10568")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};