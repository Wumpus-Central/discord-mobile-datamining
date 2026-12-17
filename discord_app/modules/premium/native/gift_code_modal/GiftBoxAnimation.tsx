// === Module 11958: GiftBoxAnimation ===

// Module 11958 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6099 from "module_6099" /* 6099 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6728 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5316 */;

const require = globalThis.__r;

require = fn;
const PremiumGiftStyles = fn(1393).PremiumGiftStyles;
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
    const match = _mod6099.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674")).with(PremiumGiftStyles.COFFEE, () => require("module_10683"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674")).with(PremiumGiftStyles.COFFEE, () => require("module_10683")).with(PremiumGiftStyles.CHEST, () => require("module_10680"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674")).with(PremiumGiftStyles.COFFEE, () => require("module_10683")).with(PremiumGiftStyles.CHEST, () => require("module_10680")).with(PremiumGiftStyles.CAKE, () => require("module_10677"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674")).with(PremiumGiftStyles.COFFEE, () => require("module_10683")).with(PremiumGiftStyles.CHEST, () => require("module_10680")).with(PremiumGiftStyles.CAKE, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10686"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674")).with(PremiumGiftStyles.COFFEE, () => require("module_10683")).with(PremiumGiftStyles.CHEST, () => require("module_10680")).with(PremiumGiftStyles.CAKE, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10686")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10689"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674")).with(PremiumGiftStyles.COFFEE, () => require("module_10683")).with(PremiumGiftStyles.CHEST, () => require("module_10680")).with(PremiumGiftStyles.CAKE, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10686")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10689")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10692"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674")).with(PremiumGiftStyles.COFFEE, () => require("module_10683")).with(PremiumGiftStyles.CHEST, () => require("module_10680")).with(PremiumGiftStyles.CAKE, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10686")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10689")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10692")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10695"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674")).with(PremiumGiftStyles.COFFEE, () => require("module_10683")).with(PremiumGiftStyles.CHEST, () => require("module_10680")).with(PremiumGiftStyles.CAKE, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10686")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10689")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10692")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10695")).otherwise(() => require("module_10674")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11959")).with(PremiumGiftStyles.BOX, () => require("module_11960")).with(PremiumGiftStyles.CUP, () => require("module_11961")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10674")).with(PremiumGiftStyles.COFFEE, () => require("module_10683")).with(PremiumGiftStyles.CHEST, () => require("module_10680")).with(PremiumGiftStyles.CAKE, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10686")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10689")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10692")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10695")).otherwise(() => require("module_10674")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};