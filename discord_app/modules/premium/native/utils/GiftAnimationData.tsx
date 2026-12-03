// discord_app/modules/premium/native/utils/GiftAnimationData.tsx
import PremiumConstants from "../../PremiumConstants.tsx";
import PremiumGiftingUtils from "../../PremiumGiftingUtils.tsx";
import _mod10354 from "../../../../../_runtime/metro/10354__.js";
import _mod10355 from "../../../../../_runtime/metro/10355__.js";
import _mod10356 from "../../../../../_runtime/metro/10356__.js";
import _mod10357 from "../../../../../_runtime/metro/10357__.js";
import _mod10358 from "../../../../../_runtime/metro/10358__.js";
import _mod10359 from "../../../../../_runtime/metro/10359__.js";
import _mod10360 from "../../../../../_runtime/metro/10360__.js";
import _mod10361 from "../../../../../_runtime/metro/10361__.js";
import _mod10362 from "../../../../../_runtime/metro/10362__.js";
import _mod10363 from "../../../../../_runtime/metro/10363__.js";
import _mod10364 from "../../../../../_runtime/metro/10364__.js";
import _mod10365 from "../../../../../_runtime/metro/10365__.js";
import _mod10366 from "../../../../../_runtime/metro/10366__.js";
import _mod10367 from "../../../../../_runtime/metro/10367__.js";
import _mod10368 from "../../../../../_runtime/metro/10368__.js";
import _mod10369 from "../../../../../_runtime/metro/10369__.js";
import _mod10370 from "../../../../../_runtime/metro/10370__.js";
import _mod10371 from "../../../../../_runtime/metro/10371__.js";
import _mod10372 from "../../../../../_runtime/metro/10372__.js";
import _mod10373 from "../../../../../_runtime/metro/10373__.js";
import _mod10374 from "../../../../../_runtime/metro/10374__.js";
import _mod10375 from "../../../../../_runtime/metro/10375__.js";
import _mod10376 from "../../../../../_runtime/metro/10376__.js";
import _mod10377 from "../../../../../_runtime/metro/10377__.js";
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
      return _mod10354;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10355;
    } else {
      return _mod10356;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10357;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10358;
    } else {
      return _mod10359;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10360;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10361;
    } else {
      return _mod10362;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10363;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10364;
    } else {
      return _mod10365;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10366;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10367;
    } else {
      return _mod10368;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10369;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10370;
    } else {
      return _mod10371;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10372;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10373;
    } else {
      return _mod10374;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10375;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10376;
    } else {
      return _mod10377;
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
