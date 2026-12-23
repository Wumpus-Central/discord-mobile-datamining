// === Module 10775: GiftAnimationData ===

// Module 10775 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8825 */;
import _mod10776 from "module_10776" /* 10776 */;
import _mod10777 from "module_10777" /* 10777 */;
import _mod10778 from "module_10778" /* 10778 */;
import _mod10779 from "module_10779" /* 10779 */;
import _mod10780 from "module_10780" /* 10780 */;
import _mod10781 from "module_10781" /* 10781 */;
import _mod10782 from "module_10782" /* 10782 */;
import _mod10783 from "module_10783" /* 10783 */;
import _mod10784 from "module_10784" /* 10784 */;
import _mod10785 from "module_10785" /* 10785 */;
import _mod10786 from "module_10786" /* 10786 */;
import _mod10787 from "module_10787" /* 10787 */;
import _mod10788 from "module_10788" /* 10788 */;
import _mod10789 from "module_10789" /* 10789 */;
import _mod10790 from "module_10790" /* 10790 */;
import _mod10791 from "module_10791" /* 10791 */;
import _mod10792 from "module_10792" /* 10792 */;
import _mod10793 from "module_10793" /* 10793 */;
import _mod10794 from "module_10794" /* 10794 */;
import _mod10795 from "module_10795" /* 10795 */;
import _mod10796 from "module_10796" /* 10796 */;
import _mod10797 from "module_10797" /* 10797 */;
import _mod10798 from "module_10798" /* 10798 */;
import _mod10799 from "module_10799" /* 10799 */;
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