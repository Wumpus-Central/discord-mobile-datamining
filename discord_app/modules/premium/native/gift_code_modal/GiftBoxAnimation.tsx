// === Module 11672: GiftBoxAnimation ===

// Module 11672 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod5987 from "module_5987" /* 5987 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6613 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5219 */;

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
    const match = _mod5987.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422")).with(PremiumGiftStyles.COFFEE, () => require("module_10431"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422")).with(PremiumGiftStyles.COFFEE, () => require("module_10431")).with(PremiumGiftStyles.CHEST, () => require("module_10428"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422")).with(PremiumGiftStyles.COFFEE, () => require("module_10431")).with(PremiumGiftStyles.CHEST, () => require("module_10428")).with(PremiumGiftStyles.CAKE, () => require("module_10425"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422")).with(PremiumGiftStyles.COFFEE, () => require("module_10431")).with(PremiumGiftStyles.CHEST, () => require("module_10428")).with(PremiumGiftStyles.CAKE, () => require("module_10425")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10434"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422")).with(PremiumGiftStyles.COFFEE, () => require("module_10431")).with(PremiumGiftStyles.CHEST, () => require("module_10428")).with(PremiumGiftStyles.CAKE, () => require("module_10425")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10434")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10437"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422")).with(PremiumGiftStyles.COFFEE, () => require("module_10431")).with(PremiumGiftStyles.CHEST, () => require("module_10428")).with(PremiumGiftStyles.CAKE, () => require("module_10425")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10434")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10437")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10440"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422")).with(PremiumGiftStyles.COFFEE, () => require("module_10431")).with(PremiumGiftStyles.CHEST, () => require("module_10428")).with(PremiumGiftStyles.CAKE, () => require("module_10425")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10434")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10437")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10440")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10443"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422")).with(PremiumGiftStyles.COFFEE, () => require("module_10431")).with(PremiumGiftStyles.CHEST, () => require("module_10428")).with(PremiumGiftStyles.CAKE, () => require("module_10425")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10434")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10437")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10440")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10443")).otherwise(() => require("module_10422")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11673")).with(PremiumGiftStyles.BOX, () => require("module_11674")).with(PremiumGiftStyles.CUP, () => require("module_11675")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10422")).with(PremiumGiftStyles.COFFEE, () => require("module_10431")).with(PremiumGiftStyles.CHEST, () => require("module_10428")).with(PremiumGiftStyles.CAKE, () => require("module_10425")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10434")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10437")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10440")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10443")).otherwise(() => require("module_10422")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};