// === Module 11855: GiftBoxAnimation ===

// Module 11855 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6015 from "module_6015" /* 6015 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6642 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;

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
    const match = _mod6015.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577")).with(PremiumGiftStyles.COFFEE, () => require("module_10586"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577")).with(PremiumGiftStyles.COFFEE, () => require("module_10586")).with(PremiumGiftStyles.CHEST, () => require("module_10583"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577")).with(PremiumGiftStyles.COFFEE, () => require("module_10586")).with(PremiumGiftStyles.CHEST, () => require("module_10583")).with(PremiumGiftStyles.CAKE, () => require("module_10580"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577")).with(PremiumGiftStyles.COFFEE, () => require("module_10586")).with(PremiumGiftStyles.CHEST, () => require("module_10583")).with(PremiumGiftStyles.CAKE, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10589"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577")).with(PremiumGiftStyles.COFFEE, () => require("module_10586")).with(PremiumGiftStyles.CHEST, () => require("module_10583")).with(PremiumGiftStyles.CAKE, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10589")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10592"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577")).with(PremiumGiftStyles.COFFEE, () => require("module_10586")).with(PremiumGiftStyles.CHEST, () => require("module_10583")).with(PremiumGiftStyles.CAKE, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10589")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10592")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10595"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577")).with(PremiumGiftStyles.COFFEE, () => require("module_10586")).with(PremiumGiftStyles.CHEST, () => require("module_10583")).with(PremiumGiftStyles.CAKE, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10589")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10592")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10595")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10598"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577")).with(PremiumGiftStyles.COFFEE, () => require("module_10586")).with(PremiumGiftStyles.CHEST, () => require("module_10583")).with(PremiumGiftStyles.CAKE, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10589")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10592")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10595")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10598")).otherwise(() => require("module_10577")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11856")).with(PremiumGiftStyles.BOX, () => require("module_11857")).with(PremiumGiftStyles.CUP, () => require("module_11858")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10577")).with(PremiumGiftStyles.COFFEE, () => require("module_10586")).with(PremiumGiftStyles.CHEST, () => require("module_10583")).with(PremiumGiftStyles.CAKE, () => require("module_10580")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10589")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10592")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10595")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10598")).otherwise(() => require("module_10577")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};