// === Module 11948: GiftBoxAnimation ===

// Module 11948 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6084 from "module_6084" /* 6084 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6713 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;

const require = globalThis.__r;

require = fn;
const PremiumGiftStyles = fn(1392).PremiumGiftStyles;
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
    const match = _mod6084.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664")).with(PremiumGiftStyles.COFFEE, () => require("module_10673"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664")).with(PremiumGiftStyles.COFFEE, () => require("module_10673")).with(PremiumGiftStyles.CHEST, () => require("module_10670"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664")).with(PremiumGiftStyles.COFFEE, () => require("module_10673")).with(PremiumGiftStyles.CHEST, () => require("module_10670")).with(PremiumGiftStyles.CAKE, () => require("module_10667"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664")).with(PremiumGiftStyles.COFFEE, () => require("module_10673")).with(PremiumGiftStyles.CHEST, () => require("module_10670")).with(PremiumGiftStyles.CAKE, () => require("module_10667")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10676"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664")).with(PremiumGiftStyles.COFFEE, () => require("module_10673")).with(PremiumGiftStyles.CHEST, () => require("module_10670")).with(PremiumGiftStyles.CAKE, () => require("module_10667")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10676")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10679"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664")).with(PremiumGiftStyles.COFFEE, () => require("module_10673")).with(PremiumGiftStyles.CHEST, () => require("module_10670")).with(PremiumGiftStyles.CAKE, () => require("module_10667")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10676")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10679")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10682"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664")).with(PremiumGiftStyles.COFFEE, () => require("module_10673")).with(PremiumGiftStyles.CHEST, () => require("module_10670")).with(PremiumGiftStyles.CAKE, () => require("module_10667")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10676")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10679")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10682")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10685"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664")).with(PremiumGiftStyles.COFFEE, () => require("module_10673")).with(PremiumGiftStyles.CHEST, () => require("module_10670")).with(PremiumGiftStyles.CAKE, () => require("module_10667")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10676")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10679")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10682")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10685")).otherwise(() => require("module_10664")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11949")).with(PremiumGiftStyles.BOX, () => require("module_11950")).with(PremiumGiftStyles.CUP, () => require("module_11951")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10664")).with(PremiumGiftStyles.COFFEE, () => require("module_10673")).with(PremiumGiftStyles.CHEST, () => require("module_10670")).with(PremiumGiftStyles.CAKE, () => require("module_10667")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10676")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10679")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10682")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10685")).otherwise(() => require("module_10664")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};