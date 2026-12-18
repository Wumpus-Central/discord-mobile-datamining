// === Module 11979: GiftBoxAnimation ===

// Module 11979 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6108 from "module_6108" /* 6108 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6738 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5328 */;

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
    const match = _mod6108.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692")).with(PremiumGiftStyles.COFFEE, () => require("module_10701"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692")).with(PremiumGiftStyles.COFFEE, () => require("module_10701")).with(PremiumGiftStyles.CHEST, () => require("module_10698"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692")).with(PremiumGiftStyles.COFFEE, () => require("module_10701")).with(PremiumGiftStyles.CHEST, () => require("module_10698")).with(PremiumGiftStyles.CAKE, () => require("module_10695"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692")).with(PremiumGiftStyles.COFFEE, () => require("module_10701")).with(PremiumGiftStyles.CHEST, () => require("module_10698")).with(PremiumGiftStyles.CAKE, () => require("module_10695")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10704"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692")).with(PremiumGiftStyles.COFFEE, () => require("module_10701")).with(PremiumGiftStyles.CHEST, () => require("module_10698")).with(PremiumGiftStyles.CAKE, () => require("module_10695")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10704")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10707"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692")).with(PremiumGiftStyles.COFFEE, () => require("module_10701")).with(PremiumGiftStyles.CHEST, () => require("module_10698")).with(PremiumGiftStyles.CAKE, () => require("module_10695")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10704")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10707")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10710"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692")).with(PremiumGiftStyles.COFFEE, () => require("module_10701")).with(PremiumGiftStyles.CHEST, () => require("module_10698")).with(PremiumGiftStyles.CAKE, () => require("module_10695")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10704")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10707")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10710")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10713"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692")).with(PremiumGiftStyles.COFFEE, () => require("module_10701")).with(PremiumGiftStyles.CHEST, () => require("module_10698")).with(PremiumGiftStyles.CAKE, () => require("module_10695")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10704")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10707")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10710")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10713")).otherwise(() => require("module_10692")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11980")).with(PremiumGiftStyles.BOX, () => require("module_11981")).with(PremiumGiftStyles.CUP, () => require("module_11982")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10692")).with(PremiumGiftStyles.COFFEE, () => require("module_10701")).with(PremiumGiftStyles.CHEST, () => require("module_10698")).with(PremiumGiftStyles.CAKE, () => require("module_10695")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10704")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10707")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10710")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10713")).otherwise(() => require("module_10692")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};