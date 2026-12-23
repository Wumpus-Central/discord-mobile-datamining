// discord_app/modules/premium/native/utils/GiftAnimationData.tsx
import PremiumConstants from "../../PremiumConstants.tsx";
import PremiumGiftingUtils from "../../PremiumGiftingUtils.tsx";
import _mod10776 from "../../../../../_runtime/metro/10776__.js";
import _mod10777 from "../../../../../_runtime/metro/10777__.js";
import _mod10778 from "../../../../../_runtime/metro/10778__.js";
import _mod10779 from "../../../../../_runtime/metro/10779__.js";
import _mod10780 from "../../../../../_runtime/metro/10780__.js";
import _mod10781 from "../../../../../_runtime/metro/10781__.js";
import _mod10782 from "../../../../../_runtime/metro/10782__.js";
import _mod10783 from "../../../../../_runtime/metro/10783__.js";
import _mod10784 from "../../../../../_runtime/metro/10784__.js";
import _mod10785 from "../../../../../_runtime/metro/10785__.js";
import _mod10786 from "../../../../../_runtime/metro/10786__.js";
import _mod10787 from "../../../../../_runtime/metro/10787__.js";
import _mod10788 from "../../../../../_runtime/metro/10788__.js";
import _mod10789 from "../../../../../_runtime/metro/10789__.js";
import _mod10790 from "../../../../../_runtime/metro/10790__.js";
import _mod10791 from "../../../../../_runtime/metro/10791__.js";
import _mod10792 from "../../../../../_runtime/metro/10792__.js";
import _mod10793 from "../../../../../_runtime/metro/10793__.js";
import _mod10794 from "../../../../../_runtime/metro/10794__.js";
import _mod10795 from "../../../../../_runtime/metro/10795__.js";
import _mod10796 from "../../../../../_runtime/metro/10796__.js";
import _mod10797 from "../../../../../_runtime/metro/10797__.js";
import _mod10798 from "../../../../../_runtime/metro/10798__.js";
import _mod10799 from "../../../../../_runtime/metro/10799__.js";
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
      return _mod10776;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10777;
    } else {
      return _mod10778;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10779;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10780;
    } else {
      return _mod10781;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10782;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10783;
    } else {
      return _mod10784;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10785;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10786;
    } else {
      return _mod10787;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10788;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10789;
    } else {
      return _mod10790;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10791;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10792;
    } else {
      return _mod10793;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10794;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10795;
    } else {
      return _mod10796;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10797;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10798;
    } else {
      return _mod10799;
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
