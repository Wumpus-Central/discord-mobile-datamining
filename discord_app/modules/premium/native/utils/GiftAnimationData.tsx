// === Module 10662: GiftAnimationData ===

// Module 10662 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8721 */;
import _mod10663 from "module_10663" /* 10663 */;
import _mod10664 from "module_10664" /* 10664 */;
import _mod10665 from "module_10665" /* 10665 */;
import _mod10666 from "module_10666" /* 10666 */;
import _mod10667 from "module_10667" /* 10667 */;
import _mod10668 from "module_10668" /* 10668 */;
import _mod10669 from "module_10669" /* 10669 */;
import _mod10670 from "module_10670" /* 10670 */;
import _mod10671 from "module_10671" /* 10671 */;
import _mod10672 from "module_10672" /* 10672 */;
import _mod10673 from "module_10673" /* 10673 */;
import _mod10674 from "module_10674" /* 10674 */;
import _mod10675 from "module_10675" /* 10675 */;
import _mod10676 from "module_10676" /* 10676 */;
import _mod10677 from "module_10677" /* 10677 */;
import _mod10678 from "module_10678" /* 10678 */;
import _mod10679 from "module_10679" /* 10679 */;
import _mod10680 from "module_10680" /* 10680 */;
import _mod10681 from "module_10681" /* 10681 */;
import _mod10682 from "module_10682" /* 10682 */;
import _mod10683 from "module_10683" /* 10683 */;
import _mod10684 from "module_10684" /* 10684 */;
import _mod10685 from "module_10685" /* 10685 */;
import _mod10686 from "module_10686" /* 10686 */;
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
      return _mod10663;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10664;
    } else {
      return _mod10665;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10666;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10667;
    } else {
      return _mod10668;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10669;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10670;
    } else {
      return _mod10671;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10672;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10673;
    } else {
      return _mod10674;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10675;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10676;
    } else {
      return _mod10677;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10678;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10679;
    } else {
      return _mod10680;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10681;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10682;
    } else {
      return _mod10683;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10684;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10685;
    } else {
      return _mod10686;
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