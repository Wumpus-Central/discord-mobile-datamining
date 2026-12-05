// discord_app/modules/premium/native/utils/GiftAnimationData.tsx
import PremiumConstants from "../../PremiumConstants.tsx";
import PremiumGiftingUtils from "../../PremiumGiftingUtils.tsx";
import _mod10471 from "../../../../../_runtime/metro/10471__.js";
import _mod10472 from "../../../../../_runtime/metro/10472__.js";
import _mod10473 from "../../../../../_runtime/metro/10473__.js";
import _mod10474 from "../../../../../_runtime/metro/10474__.js";
import _mod10475 from "../../../../../_runtime/metro/10475__.js";
import _mod10476 from "../../../../../_runtime/metro/10476__.js";
import _mod10477 from "../../../../../_runtime/metro/10477__.js";
import _mod10478 from "../../../../../_runtime/metro/10478__.js";
import _mod10479 from "../../../../../_runtime/metro/10479__.js";
import _mod10480 from "../../../../../_runtime/metro/10480__.js";
import _mod10481 from "../../../../../_runtime/metro/10481__.js";
import _mod10482 from "../../../../../_runtime/metro/10482__.js";
import _mod10483 from "../../../../../_runtime/metro/10483__.js";
import _mod10484 from "../../../../../_runtime/metro/10484__.js";
import _mod10485 from "../../../../../_runtime/metro/10485__.js";
import _mod10486 from "../../../../../_runtime/metro/10486__.js";
import _mod10487 from "../../../../../_runtime/metro/10487__.js";
import _mod10488 from "../../../../../_runtime/metro/10488__.js";
import _mod10489 from "../../../../../_runtime/metro/10489__.js";
import _mod10490 from "../../../../../_runtime/metro/10490__.js";
import _mod10491 from "../../../../../_runtime/metro/10491__.js";
import _mod10492 from "../../../../../_runtime/metro/10492__.js";
import _mod10493 from "../../../../../_runtime/metro/10493__.js";
import _mod10494 from "../../../../../_runtime/metro/10494__.js";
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
      return _mod10471;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10472;
    } else {
      return _mod10473;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10474;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10475;
    } else {
      return _mod10476;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10477;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10478;
    } else {
      return _mod10479;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10480;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10481;
    } else {
      return _mod10482;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10483;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10484;
    } else {
      return _mod10485;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10486;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10487;
    } else {
      return _mod10488;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10489;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10490;
    } else {
      return _mod10491;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return _mod10492;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return _mod10493;
    } else {
      return _mod10494;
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
