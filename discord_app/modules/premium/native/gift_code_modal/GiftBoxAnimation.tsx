// === Module 11940: GiftBoxAnimation ===

// Module 11940 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6079 from "module_6079" /* 6079 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6707 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5308 */;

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
    const match = _mod6079.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656")).with(PremiumGiftStyles.COFFEE, () => require("module_10665"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656")).with(PremiumGiftStyles.COFFEE, () => require("module_10665")).with(PremiumGiftStyles.CHEST, () => require("module_10662"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656")).with(PremiumGiftStyles.COFFEE, () => require("module_10665")).with(PremiumGiftStyles.CHEST, () => require("module_10662")).with(PremiumGiftStyles.CAKE, () => require("module_10659"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656")).with(PremiumGiftStyles.COFFEE, () => require("module_10665")).with(PremiumGiftStyles.CHEST, () => require("module_10662")).with(PremiumGiftStyles.CAKE, () => require("module_10659")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10668"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656")).with(PremiumGiftStyles.COFFEE, () => require("module_10665")).with(PremiumGiftStyles.CHEST, () => require("module_10662")).with(PremiumGiftStyles.CAKE, () => require("module_10659")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10671"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656")).with(PremiumGiftStyles.COFFEE, () => require("module_10665")).with(PremiumGiftStyles.CHEST, () => require("module_10662")).with(PremiumGiftStyles.CAKE, () => require("module_10659")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10671")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10674"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656")).with(PremiumGiftStyles.COFFEE, () => require("module_10665")).with(PremiumGiftStyles.CHEST, () => require("module_10662")).with(PremiumGiftStyles.CAKE, () => require("module_10659")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10671")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10674")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10677"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656")).with(PremiumGiftStyles.COFFEE, () => require("module_10665")).with(PremiumGiftStyles.CHEST, () => require("module_10662")).with(PremiumGiftStyles.CAKE, () => require("module_10659")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10671")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10674")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10677")).otherwise(() => require("module_10656")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11941")).with(PremiumGiftStyles.BOX, () => require("module_11942")).with(PremiumGiftStyles.CUP, () => require("module_11943")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10656")).with(PremiumGiftStyles.COFFEE, () => require("module_10665")).with(PremiumGiftStyles.CHEST, () => require("module_10662")).with(PremiumGiftStyles.CAKE, () => require("module_10659")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10671")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10674")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10677")).otherwise(() => require("module_10656")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};