// === Module 11725: GiftBoxAnimation ===

// Module 11725 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod5960 from "module_5960" /* 5960 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6587 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5187 */;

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
    const match = _mod5960.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473")).with(PremiumGiftStyles.COFFEE, () => require("module_10482"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473")).with(PremiumGiftStyles.COFFEE, () => require("module_10482")).with(PremiumGiftStyles.CHEST, () => require("module_10479"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473")).with(PremiumGiftStyles.COFFEE, () => require("module_10482")).with(PremiumGiftStyles.CHEST, () => require("module_10479")).with(PremiumGiftStyles.CAKE, () => require("module_10476"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473")).with(PremiumGiftStyles.COFFEE, () => require("module_10482")).with(PremiumGiftStyles.CHEST, () => require("module_10479")).with(PremiumGiftStyles.CAKE, () => require("module_10476")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10485"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473")).with(PremiumGiftStyles.COFFEE, () => require("module_10482")).with(PremiumGiftStyles.CHEST, () => require("module_10479")).with(PremiumGiftStyles.CAKE, () => require("module_10476")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10485")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10488"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473")).with(PremiumGiftStyles.COFFEE, () => require("module_10482")).with(PremiumGiftStyles.CHEST, () => require("module_10479")).with(PremiumGiftStyles.CAKE, () => require("module_10476")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10485")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10488")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10491"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473")).with(PremiumGiftStyles.COFFEE, () => require("module_10482")).with(PremiumGiftStyles.CHEST, () => require("module_10479")).with(PremiumGiftStyles.CAKE, () => require("module_10476")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10485")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10488")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10491")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10494"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473")).with(PremiumGiftStyles.COFFEE, () => require("module_10482")).with(PremiumGiftStyles.CHEST, () => require("module_10479")).with(PremiumGiftStyles.CAKE, () => require("module_10476")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10485")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10488")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10491")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10494")).otherwise(() => require("module_10473")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_11726")).with(PremiumGiftStyles.BOX, () => require("module_11727")).with(PremiumGiftStyles.CUP, () => require("module_11728")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10473")).with(PremiumGiftStyles.COFFEE, () => require("module_10482")).with(PremiumGiftStyles.CHEST, () => require("module_10479")).with(PremiumGiftStyles.CAKE, () => require("module_10476")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10485")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10488")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10491")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10494")).otherwise(() => require("module_10473")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};