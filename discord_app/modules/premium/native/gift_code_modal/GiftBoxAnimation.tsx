// === Module 12291: GiftBoxAnimation ===

// Module 12291 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6176 from "module_6176" /* 6176 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6806 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;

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
    const match = _mod6176.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778")).with(PremiumGiftStyles.COFFEE, () => require("module_10787"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778")).with(PremiumGiftStyles.COFFEE, () => require("module_10787")).with(PremiumGiftStyles.CHEST, () => require("module_10784"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778")).with(PremiumGiftStyles.COFFEE, () => require("module_10787")).with(PremiumGiftStyles.CHEST, () => require("module_10784")).with(PremiumGiftStyles.CAKE, () => require("module_10781"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778")).with(PremiumGiftStyles.COFFEE, () => require("module_10787")).with(PremiumGiftStyles.CHEST, () => require("module_10784")).with(PremiumGiftStyles.CAKE, () => require("module_10781")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10790"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778")).with(PremiumGiftStyles.COFFEE, () => require("module_10787")).with(PremiumGiftStyles.CHEST, () => require("module_10784")).with(PremiumGiftStyles.CAKE, () => require("module_10781")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10790")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10793"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778")).with(PremiumGiftStyles.COFFEE, () => require("module_10787")).with(PremiumGiftStyles.CHEST, () => require("module_10784")).with(PremiumGiftStyles.CAKE, () => require("module_10781")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10790")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10793")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10796"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778")).with(PremiumGiftStyles.COFFEE, () => require("module_10787")).with(PremiumGiftStyles.CHEST, () => require("module_10784")).with(PremiumGiftStyles.CAKE, () => require("module_10781")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10790")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10793")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10796")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10799"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778")).with(PremiumGiftStyles.COFFEE, () => require("module_10787")).with(PremiumGiftStyles.CHEST, () => require("module_10784")).with(PremiumGiftStyles.CAKE, () => require("module_10781")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10790")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10793")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10796")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10799")).otherwise(() => require("module_10778")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12292")).with(PremiumGiftStyles.BOX, () => require("module_12293")).with(PremiumGiftStyles.CUP, () => require("module_12294")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10778")).with(PremiumGiftStyles.COFFEE, () => require("module_10787")).with(PremiumGiftStyles.CHEST, () => require("module_10784")).with(PremiumGiftStyles.CAKE, () => require("module_10781")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10790")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10793")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10796")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10799")).otherwise(() => require("module_10778")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};