// === Module 11957: GiftBoxAnimation ===

// Module 11957 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 5629 */;
import _mod5837 from "module_5837" /* 5837 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5045 */;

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
    const match = _mod5837.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325")).with(PremiumGiftStyles.COFFEE, () => require("module_11334"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325")).with(PremiumGiftStyles.COFFEE, () => require("module_11334")).with(PremiumGiftStyles.CHEST, () => require("module_11331"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325")).with(PremiumGiftStyles.COFFEE, () => require("module_11334")).with(PremiumGiftStyles.CHEST, () => require("module_11331")).with(PremiumGiftStyles.CAKE, () => require("module_11328"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325")).with(PremiumGiftStyles.COFFEE, () => require("module_11334")).with(PremiumGiftStyles.CHEST, () => require("module_11331")).with(PremiumGiftStyles.CAKE, () => require("module_11328")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_11337"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325")).with(PremiumGiftStyles.COFFEE, () => require("module_11334")).with(PremiumGiftStyles.CHEST, () => require("module_11331")).with(PremiumGiftStyles.CAKE, () => require("module_11328")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_11337")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_11340"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325")).with(PremiumGiftStyles.COFFEE, () => require("module_11334")).with(PremiumGiftStyles.CHEST, () => require("module_11331")).with(PremiumGiftStyles.CAKE, () => require("module_11328")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_11337")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_11340")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_11343"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325")).with(PremiumGiftStyles.COFFEE, () => require("module_11334")).with(PremiumGiftStyles.CHEST, () => require("module_11331")).with(PremiumGiftStyles.CAKE, () => require("module_11328")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_11337")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_11340")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_11343")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_11346"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325")).with(PremiumGiftStyles.COFFEE, () => require("module_11334")).with(PremiumGiftStyles.CHEST, () => require("module_11331")).with(PremiumGiftStyles.CAKE, () => require("module_11328")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_11337")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_11340")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_11343")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_11346")).otherwise(() => require("module_11325")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11958")).with(PremiumGiftStyles.BOX, () => require("module_11959")).with(PremiumGiftStyles.CUP, () => require("module_11960")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_11325")).with(PremiumGiftStyles.COFFEE, () => require("module_11334")).with(PremiumGiftStyles.CHEST, () => require("module_11331")).with(PremiumGiftStyles.CAKE, () => require("module_11328")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_11337")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_11340")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_11343")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_11346")).otherwise(() => require("module_11325")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};