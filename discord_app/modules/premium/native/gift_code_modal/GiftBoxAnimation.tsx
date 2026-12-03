// === Module 11605: GiftBoxAnimation ===

// Module 11605 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod5923 from "module_5923" /* 5923 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6549 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5155 */;

const require = globalThis.__r;

require = fn;
const PremiumGiftStyles = fn(1390).PremiumGiftStyles;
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
    const match = _mod5923.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356")).with(PremiumGiftStyles.COFFEE, () => require("module_10365"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356")).with(PremiumGiftStyles.COFFEE, () => require("module_10365")).with(PremiumGiftStyles.CHEST, () => require("module_10362"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356")).with(PremiumGiftStyles.COFFEE, () => require("module_10365")).with(PremiumGiftStyles.CHEST, () => require("module_10362")).with(PremiumGiftStyles.CAKE, () => require("module_10359"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356")).with(PremiumGiftStyles.COFFEE, () => require("module_10365")).with(PremiumGiftStyles.CHEST, () => require("module_10362")).with(PremiumGiftStyles.CAKE, () => require("module_10359")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10368"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356")).with(PremiumGiftStyles.COFFEE, () => require("module_10365")).with(PremiumGiftStyles.CHEST, () => require("module_10362")).with(PremiumGiftStyles.CAKE, () => require("module_10359")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10368")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10371"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356")).with(PremiumGiftStyles.COFFEE, () => require("module_10365")).with(PremiumGiftStyles.CHEST, () => require("module_10362")).with(PremiumGiftStyles.CAKE, () => require("module_10359")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10368")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10371")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10374"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356")).with(PremiumGiftStyles.COFFEE, () => require("module_10365")).with(PremiumGiftStyles.CHEST, () => require("module_10362")).with(PremiumGiftStyles.CAKE, () => require("module_10359")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10368")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10371")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10374")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10377"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356")).with(PremiumGiftStyles.COFFEE, () => require("module_10365")).with(PremiumGiftStyles.CHEST, () => require("module_10362")).with(PremiumGiftStyles.CAKE, () => require("module_10359")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10368")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10371")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10374")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10377")).otherwise(() => require("module_10356")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11606")).with(PremiumGiftStyles.BOX, () => require("module_11607")).with(PremiumGiftStyles.CUP, () => require("module_11608")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10356")).with(PremiumGiftStyles.COFFEE, () => require("module_10365")).with(PremiumGiftStyles.CHEST, () => require("module_10362")).with(PremiumGiftStyles.CAKE, () => require("module_10359")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10368")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10371")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10374")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10377")).otherwise(() => require("module_10356")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};