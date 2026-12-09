// discord_app/modules/premium/native/utils/GiftAnimationData.tsx
import PremiumConstants from "../../PremiumConstants.tsx";
import PremiumGiftingUtils from "../../PremiumGiftingUtils.tsx";
import _mod10530 from "../../../../../_runtime/metro/10530__.js";
import _mod10531 from "../../../../../_runtime/metro/10531__.js";
import _mod10532 from "../../../../../_runtime/metro/10532__.js";
import _mod10533 from "../../../../../_runtime/metro/10533__.js";
import _mod10534 from "../../../../../_runtime/metro/10534__.js";
import _mod10535 from "../../../../../_runtime/metro/10535__.js";
import _mod10536 from "../../../../../_runtime/metro/10536__.js";
import _mod10537 from "../../../../../_runtime/metro/10537__.js";
import _mod10538 from "../../../../../_runtime/metro/10538__.js";
import _mod10539 from "../../../../../_runtime/metro/10539__.js";
import _mod10540 from "../../../../../_runtime/metro/10540__.js";
import _mod10541 from "../../../../../_runtime/metro/10541__.js";
import _mod10542 from "../../../../../_runtime/metro/10542__.js";
import _mod10543 from "../../../../../_runtime/metro/10543__.js";
import _mod10544 from "../../../../../_runtime/metro/10544__.js";
import _mod10545 from "../../../../../_runtime/metro/10545__.js";
import _mod10546 from "../../../../../_runtime/metro/10546__.js";
import _mod10547 from "../../../../../_runtime/metro/10547__.js";
import _mod10548 from "../../../../../_runtime/metro/10548__.js";
import _mod10549 from "../../../../../_runtime/metro/10549__.js";
import _mod10550 from "../../../../../_runtime/metro/10550__.js";
import _mod10551 from "../../../../../_runtime/metro/10551__.js";
import _mod10552 from "../../../../../_runtime/metro/10552__.js";
import _mod10553 from "../../../../../_runtime/metro/10553__.js";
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
      return _mod10530;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10531;
    } else {
      return _mod10532;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10533;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10534;
    } else {
      return _mod10535;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10536;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10537;
    } else {
      return _mod10538;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10539;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10540;
    } else {
      return _mod10541;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10542;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10543;
    } else {
      return _mod10544;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10545;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10546;
    } else {
      return _mod10547;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10548;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10549;
    } else {
      return _mod10550;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10551;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10552;
    } else {
      return _mod10553;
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
