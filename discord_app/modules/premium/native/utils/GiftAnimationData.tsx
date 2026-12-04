// discord_app/modules/premium/native/utils/GiftAnimationData.tsx
import PremiumConstants from "../../PremiumConstants.tsx";
import PremiumGiftingUtils from "../../PremiumGiftingUtils.tsx";
import _mod10421 from "../../../../../_runtime/metro/10421__.js";
import _mod10422 from "../../../../../_runtime/metro/10422__.js";
import _mod10423 from "../../../../../_runtime/metro/10423__.js";
import _mod10424 from "../../../../../_runtime/metro/10424__.js";
import _mod10425 from "../../../../../_runtime/metro/10425__.js";
import _mod10426 from "../../../../../_runtime/metro/10426__.js";
import _mod10427 from "../../../../../_runtime/metro/10427__.js";
import _mod10428 from "../../../../../_runtime/metro/10428__.js";
import _mod10429 from "../../../../../_runtime/metro/10429__.js";
import _mod10430 from "../../../../../_runtime/metro/10430__.js";
import _mod10431 from "../../../../../_runtime/metro/10431__.js";
import _mod10432 from "../../../../../_runtime/metro/10432__.js";
import _mod10433 from "../../../../../_runtime/metro/10433__.js";
import _mod10434 from "../../../../../_runtime/metro/10434__.js";
import _mod10435 from "../../../../../_runtime/metro/10435__.js";
import _mod10436 from "../../../../../_runtime/metro/10436__.js";
import _mod10437 from "../../../../../_runtime/metro/10437__.js";
import _mod10438 from "../../../../../_runtime/metro/10438__.js";
import _mod10439 from "../../../../../_runtime/metro/10439__.js";
import _mod10440 from "../../../../../_runtime/metro/10440__.js";
import _mod10441 from "../../../../../_runtime/metro/10441__.js";
import _mod10442 from "../../../../../_runtime/metro/10442__.js";
import _mod10443 from "../../../../../_runtime/metro/10443__.js";
import _mod10444 from "../../../../../_runtime/metro/10444__.js";
import size from "../../../../../_runtime/metro/00002__.js";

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
      return _mod10421;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10422;
    } else {
      return _mod10423;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10424;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10425;
    } else {
      return _mod10426;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10427;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10428;
    } else {
      return _mod10429;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10430;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10431;
    } else {
      return _mod10432;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10433;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10434;
    } else {
      return _mod10435;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10436;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10437;
    } else {
      return _mod10438;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10439;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10440;
    } else {
      return _mod10441;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10442;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10443;
    } else {
      return _mod10444;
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
