// === Module 12132: GiftBoxAnimation ===

// Module 12132 (GiftBoxAnimation)
import initialize from "initialize" /* 504 */;
import _mod6080 from "module_6080" /* 6080 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6710 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;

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
    const match = _mod6080.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133"));
    const withResult1 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134"));
    const withResult2 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135"));
    const withResult3 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665"));
    const withResult4 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665")).with(PremiumGiftStyles.COFFEE, () => require("module_10674"));
    const withResult5 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665")).with(PremiumGiftStyles.COFFEE, () => require("module_10674")).with(PremiumGiftStyles.CHEST, () => require("module_10671"));
    const withResult6 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665")).with(PremiumGiftStyles.COFFEE, () => require("module_10674")).with(PremiumGiftStyles.CHEST, () => require("module_10671")).with(PremiumGiftStyles.CAKE, () => require("module_10668"));
    const withResult7 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665")).with(PremiumGiftStyles.COFFEE, () => require("module_10674")).with(PremiumGiftStyles.CHEST, () => require("module_10671")).with(PremiumGiftStyles.CAKE, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10677"));
    const withResult8 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665")).with(PremiumGiftStyles.COFFEE, () => require("module_10674")).with(PremiumGiftStyles.CHEST, () => require("module_10671")).with(PremiumGiftStyles.CAKE, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10680"));
    const withResult9 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665")).with(PremiumGiftStyles.COFFEE, () => require("module_10674")).with(PremiumGiftStyles.CHEST, () => require("module_10671")).with(PremiumGiftStyles.CAKE, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10680")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10683"));
    const withResult10 = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665")).with(PremiumGiftStyles.COFFEE, () => require("module_10674")).with(PremiumGiftStyles.CHEST, () => require("module_10671")).with(PremiumGiftStyles.CAKE, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10680")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10683")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10686"));
    const obj = { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665")).with(PremiumGiftStyles.COFFEE, () => require("module_10674")).with(PremiumGiftStyles.CHEST, () => require("module_10671")).with(PremiumGiftStyles.CAKE, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10680")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10683")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10686")).otherwise(() => require("module_10665")), autoPlay: !tmp4, style: { width: 320, height: 212 } };
    return jsx(LottieAnimationViewDefault, { source: match.with(PremiumGiftStyles.SNOWGLOBE, () => require("module_12133")).with(PremiumGiftStyles.BOX, () => require("module_12134")).with(PremiumGiftStyles.CUP, () => require("module_12135")).with(PremiumGiftStyles.STANDARD_BOX, () => require("module_10665")).with(PremiumGiftStyles.COFFEE, () => require("module_10674")).with(PremiumGiftStyles.CHEST, () => require("module_10671")).with(PremiumGiftStyles.CAKE, () => require("module_10668")).with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("module_10677")).with(PremiumGiftStyles.SEASONAL_CAKE, () => require("module_10680")).with(PremiumGiftStyles.SEASONAL_CHEST, () => require("module_10683")).with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("module_10686")).otherwise(() => require("module_10665")), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};