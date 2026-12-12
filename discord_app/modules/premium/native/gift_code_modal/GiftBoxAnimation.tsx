// === Module 11868: GiftBoxAnimation ===

// Module 11868 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6015 from "module_6015" /* 6015 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6643 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;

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
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585")).with(PremiumGiftStyles.COFFEE, () => require("module_10594"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585")).with(PremiumGiftStyles.COFFEE, () => require("module_10594")).with(PremiumGiftStyles.CHEST, () => require("module_10591"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585")).with(PremiumGiftStyles.COFFEE, () => require("module_10594")).with(PremiumGiftStyles.CHEST, () => require("module_10591")).with(PremiumGiftStyles.CAKE, () => require("module_10588"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585")).with(PremiumGiftStyles.COFFEE, () => require("module_10594")).with(PremiumGiftStyles.CHEST, () => require("module_10591")).with(PremiumGiftStyles.CAKE, () => require("module_10588")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10597"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585")).with(PremiumGiftStyles.COFFEE, () => require("module_10594")).with(PremiumGiftStyles.CHEST, () => require("module_10591")).with(PremiumGiftStyles.CAKE, () => require("module_10588")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10597")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10600"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585")).with(PremiumGiftStyles.COFFEE, () => require("module_10594")).with(PremiumGiftStyles.CHEST, () => require("module_10591")).with(PremiumGiftStyles.CAKE, () => require("module_10588")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10597")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10600")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10603"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585")).with(PremiumGiftStyles.COFFEE, () => require("module_10594")).with(PremiumGiftStyles.CHEST, () => require("module_10591")).with(PremiumGiftStyles.CAKE, () => require("module_10588")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10597")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10600")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10603")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10606"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585")).with(PremiumGiftStyles.COFFEE, () => require("module_10594")).with(PremiumGiftStyles.CHEST, () => require("module_10591")).with(PremiumGiftStyles.CAKE, () => require("module_10588")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10597")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10600")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10603")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10606")).otherwise(() => require("module_10585")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11869")).with(PremiumGiftStyles.BOX, () => require("module_11870")).with(PremiumGiftStyles.CUP, () => require("module_11871")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10585")).with(PremiumGiftStyles.COFFEE, () => require("module_10594")).with(PremiumGiftStyles.CHEST, () => require("module_10591")).with(PremiumGiftStyles.CAKE, () => require("module_10588")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10597")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10600")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10603")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10606")).otherwise(() => require("module_10585")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};