// === Module 10419: GiftAnimationData ===

// Module 10419 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8600 */;
import _mod10420 from "module_10420" /* 10420 */;
import _mod10421 from "module_10421" /* 10421 */;
import _mod10422 from "module_10422" /* 10422 */;
import _mod10423 from "module_10423" /* 10423 */;
import _mod10424 from "module_10424" /* 10424 */;
import _mod10425 from "module_10425" /* 10425 */;
import _mod10426 from "module_10426" /* 10426 */;
import _mod10427 from "module_10427" /* 10427 */;
import _mod10428 from "module_10428" /* 10428 */;
import _mod10429 from "module_10429" /* 10429 */;
import _mod10430 from "module_10430" /* 10430 */;
import _mod10431 from "module_10431" /* 10431 */;
import _mod10432 from "module_10432" /* 10432 */;
import _mod10433 from "module_10433" /* 10433 */;
import _mod10434 from "module_10434" /* 10434 */;
import _mod10435 from "module_10435" /* 10435 */;
import _mod10436 from "module_10436" /* 10436 */;
import _mod10437 from "module_10437" /* 10437 */;
import _mod10438 from "module_10438" /* 10438 */;
import _mod10439 from "module_10439" /* 10439 */;
import _mod10440 from "module_10440" /* 10440 */;
import _mod10441 from "module_10441" /* 10441 */;
import _mod10442 from "module_10442" /* 10442 */;
import _mod10443 from "module_10443" /* 10443 */;
import size from "module_2" /* 2 */;

const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const LottieType = { JSON: 0, [0]: "JSON", LOTTIE: 1, [1]: "LOTTIE" };
const result = size.fileFinishedImporting("modules/premium/native/utils/GiftAnimationData.tsx");

export { LottieType };
export function getLottieType(giftStyle) {
  if (giftStyle === PremiumGiftStyles.NITROWEEN_STANDARD) {
    let _JSON = obj.LOTTIE;
  } else {
    _JSON = obj.JSON;
  }
  return _JSON;
}
export function getGiftAnimationData(giftStyle, ACTION) {
  if (PremiumGiftStyles.STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10420;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10421;
    } else {
      return _mod10422;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10423;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10424;
    } else {
      return _mod10425;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10426;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10427;
    } else {
      return _mod10428;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10429;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10430;
    } else {
      return _mod10431;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10432;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10433;
    } else {
      return _mod10434;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10435;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10436;
    } else {
      return _mod10437;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10438;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10439;
    } else {
      return _mod10440;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10441;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10442;
    } else {
      return _mod10443;
    }
  } else {
    if (PremiumGiftStyles.SNOWGLOBE !== giftStyle) {
      if (PremiumGiftStyles.BOX !== giftStyle) {
        const CUP = PremiumGiftStyles.CUP;
      }
    }
    const _Error = Error;
    throw Error();
  }
}