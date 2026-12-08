// === Module 11771: GiftBoxAnimation ===

// Module 11771 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod5964 from "module_5964" /* 5964 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6591 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5190 */;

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
    const match = _mod5964.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519")).with(PremiumGiftStyles.COFFEE, () => require("module_10528"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519")).with(PremiumGiftStyles.COFFEE, () => require("module_10528")).with(PremiumGiftStyles.CHEST, () => require("module_10525"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519")).with(PremiumGiftStyles.COFFEE, () => require("module_10528")).with(PremiumGiftStyles.CHEST, () => require("module_10525")).with(PremiumGiftStyles.CAKE, () => require("module_10522"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519")).with(PremiumGiftStyles.COFFEE, () => require("module_10528")).with(PremiumGiftStyles.CHEST, () => require("module_10525")).with(PremiumGiftStyles.CAKE, () => require("module_10522")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10531"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519")).with(PremiumGiftStyles.COFFEE, () => require("module_10528")).with(PremiumGiftStyles.CHEST, () => require("module_10525")).with(PremiumGiftStyles.CAKE, () => require("module_10522")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10531")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10534"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519")).with(PremiumGiftStyles.COFFEE, () => require("module_10528")).with(PremiumGiftStyles.CHEST, () => require("module_10525")).with(PremiumGiftStyles.CAKE, () => require("module_10522")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10531")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10534")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10537"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519")).with(PremiumGiftStyles.COFFEE, () => require("module_10528")).with(PremiumGiftStyles.CHEST, () => require("module_10525")).with(PremiumGiftStyles.CAKE, () => require("module_10522")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10531")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10534")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10537")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10540"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519")).with(PremiumGiftStyles.COFFEE, () => require("module_10528")).with(PremiumGiftStyles.CHEST, () => require("module_10525")).with(PremiumGiftStyles.CAKE, () => require("module_10522")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10531")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10534")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10537")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10540")).otherwise(() => require("module_10519")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11772")).with(PremiumGiftStyles.BOX, () => require("module_11773")).with(PremiumGiftStyles.CUP, () => require("module_11774")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10519")).with(PremiumGiftStyles.COFFEE, () => require("module_10528")).with(PremiumGiftStyles.CHEST, () => require("module_10525")).with(PremiumGiftStyles.CAKE, () => require("module_10522")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10531")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10534")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10537")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10540")).otherwise(() => require("module_10519")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};