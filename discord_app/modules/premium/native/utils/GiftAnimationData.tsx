// discord_app/modules/premium/native/utils/GiftAnimationData.tsx
import PremiumConstants from "../../PremiumConstants.tsx";
import PremiumGiftingUtils from "../../PremiumGiftingUtils.tsx";
import _mod10690 from "../../../../../_runtime/metro/10690__.js";
import _mod10691 from "../../../../../_runtime/metro/10691__.js";
import _mod10692 from "../../../../../_runtime/metro/10692__.js";
import _mod10693 from "../../../../../_runtime/metro/10693__.js";
import _mod10694 from "../../../../../_runtime/metro/10694__.js";
import _mod10695 from "../../../../../_runtime/metro/10695__.js";
import _mod10696 from "../../../../../_runtime/metro/10696__.js";
import _mod10697 from "../../../../../_runtime/metro/10697__.js";
import _mod10698 from "../../../../../_runtime/metro/10698__.js";
import _mod10699 from "../../../../../_runtime/metro/10699__.js";
import _mod10700 from "../../../../../_runtime/metro/10700__.js";
import _mod10701 from "../../../../../_runtime/metro/10701__.js";
import _mod10702 from "../../../../../_runtime/metro/10702__.js";
import _mod10703 from "../../../../../_runtime/metro/10703__.js";
import _mod10704 from "../../../../../_runtime/metro/10704__.js";
import _mod10705 from "../../../../../_runtime/metro/10705__.js";
import _mod10706 from "../../../../../_runtime/metro/10706__.js";
import _mod10707 from "../../../../../_runtime/metro/10707__.js";
import _mod10708 from "../../../../../_runtime/metro/10708__.js";
import _mod10709 from "../../../../../_runtime/metro/10709__.js";
import _mod10710 from "../../../../../_runtime/metro/10710__.js";
import _mod10711 from "../../../../../_runtime/metro/10711__.js";
import _mod10712 from "../../../../../_runtime/metro/10712__.js";
import _mod10713 from "../../../../../_runtime/metro/10713__.js";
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
      return _mod10690;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10691;
    } else {
      return _mod10692;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10693;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10694;
    } else {
      return _mod10695;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10696;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10697;
    } else {
      return _mod10698;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10699;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10700;
    } else {
      return _mod10701;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10702;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10703;
    } else {
      return _mod10704;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10705;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10706;
    } else {
      return _mod10707;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10708;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10709;
    } else {
      return _mod10710;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10711;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10712;
    } else {
      return _mod10713;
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
