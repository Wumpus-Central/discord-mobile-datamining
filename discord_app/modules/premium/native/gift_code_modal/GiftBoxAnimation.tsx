// === Module 12299: GiftBoxAnimation ===

// Module 12299 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6178 from "module_6178" /* 6178 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6808 */;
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
    const match = _mod6178.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783")).with(PremiumGiftStyles.COFFEE, () => require("module_10792"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783")).with(PremiumGiftStyles.COFFEE, () => require("module_10792")).with(PremiumGiftStyles.CHEST, () => require("module_10789"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783")).with(PremiumGiftStyles.COFFEE, () => require("module_10792")).with(PremiumGiftStyles.CHEST, () => require("module_10789")).with(PremiumGiftStyles.CAKE, () => require("module_10786"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783")).with(PremiumGiftStyles.COFFEE, () => require("module_10792")).with(PremiumGiftStyles.CHEST, () => require("module_10789")).with(PremiumGiftStyles.CAKE, () => require("module_10786")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10795"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783")).with(PremiumGiftStyles.COFFEE, () => require("module_10792")).with(PremiumGiftStyles.CHEST, () => require("module_10789")).with(PremiumGiftStyles.CAKE, () => require("module_10786")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10795")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10798"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783")).with(PremiumGiftStyles.COFFEE, () => require("module_10792")).with(PremiumGiftStyles.CHEST, () => require("module_10789")).with(PremiumGiftStyles.CAKE, () => require("module_10786")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10795")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10798")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10801"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783")).with(PremiumGiftStyles.COFFEE, () => require("module_10792")).with(PremiumGiftStyles.CHEST, () => require("module_10789")).with(PremiumGiftStyles.CAKE, () => require("module_10786")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10795")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10798")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10801")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10804"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783")).with(PremiumGiftStyles.COFFEE, () => require("module_10792")).with(PremiumGiftStyles.CHEST, () => require("module_10789")).with(PremiumGiftStyles.CAKE, () => require("module_10786")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10795")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10798")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10801")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10804")).otherwise(() => require("module_10783")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12300")).with(PremiumGiftStyles.BOX, () => require("module_12301")).with(PremiumGiftStyles.CUP, () => require("module_12302")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10783")).with(PremiumGiftStyles.COFFEE, () => require("module_10792")).with(PremiumGiftStyles.CHEST, () => require("module_10789")).with(PremiumGiftStyles.CAKE, () => require("module_10786")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10795")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10798")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10801")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10804")).otherwise(() => require("module_10783")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};