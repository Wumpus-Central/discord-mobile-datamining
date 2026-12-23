// discord_app/modules/user_profile/native/EditCollectiblesCTAButton.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef1662 from "../../../../_runtime/metro/01662__.js";
import PremiumUtilsDefault from "../../../utils/PremiumUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import CollectiblesActionCreators from "../../collectibles/CollectiblesActionCreators.tsx";
import EditCollectiblesActionCreators from "EditCollectiblesActionCreators.tsx";
import openProductDetailsActionSheet from "../../collectibles/native/openProductDetailsActionSheet.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";

require = fn;
function useEditCollectiblesCTA(user) {
  user = user.user;
  const selectedSkuId = user.selectedSkuId;
  ({ isTryItOut, onApply } = user);
  const onClose = user.onClose;
  const analyticsLocations = user.analyticsLocations;
  const analyticsSource = user.analyticsSource;
  isTryItOut = undefined;
  c7 = undefined;
  let isShopStandalonePdpMobileEnabled;
  ({ purchase, product } = selectedSkuId(onApply[8])(selectedSkuId));
  const tmp2 = selectedSkuId(onApply[8])(selectedSkuId);
  const canUseCollectiblesResult = selectedSkuId(onApply[9]).canUseCollectibles(user);
  let obj = selectedSkuId(onApply[9]);
  let result = user(onApply[10]).isPremiumCollectiblesProduct(product);
  if (!result) {
    result = tmp4(tmp[10]).isPremiumCollectiblesPurchase(purchase);
    const tmp4Result = tmp4(tmp[10]);
  }
  let result1 = !canUseCollectiblesResult;
  if (!canUseCollectiblesResult) {
    result1 = tmp4(tmp[10]).isPremiumCollectiblesPurchase(purchase);
    const tmp4Result3 = tmp4(tmp[10]);
  }
  let tmp7 = null == selectedSkuId;
  if (!tmp7) {
    tmp7 = null != purchase && !result1;
    const tmp8 = null != purchase && !result1;
  }
  if (!tmp7) {
    let tmp9 = result;
    if (result) {
      tmp9 = isTryItOut;
    }
    tmp7 = tmp9;
  }
  isTryItOut = tmp7;
  if (result) {
    result = !canUseCollectiblesResult;
  }
  if (result) {
    result = !isTryItOut;
  }
  c7 = result;
  let obj2 = user(onApply[10]);
  isShopStandalonePdpMobileEnabled = user(onApply[11]).useIsShopStandalonePdpMobileEnabled(
    "edit_collectibles_cta_button",
  );
  items = [tmp7, result, user];
  const items1 = [
    tmp7,
    onApply,
    onClose,
    result,
    isShopStandalonePdpMobileEnabled,
    analyticsLocations,
    analyticsSource,
    selectedSkuId,
  ];
  const memo = onClose.useMemo(() => {
    if (isTryItOut) {
      const intl3 = util.intl;
      let stringResult = intl3.string(util.t.Jh8fJz);
    } else if (c7) {
      const intl2 = util.intl;
      const string = intl2.string;
      let KXLX7l = util.t;
      if (isPremiumResult) {
        KXLX7l = KXLX7l.KXLX7l;
        let stringResult1 = string(KXLX7l);
      } else {
        stringResult1 = string(KXLX7l.mr4K7D);
      }
      isPremiumResult = PremiumUtilsDefault.isPremium(user);
    } else {
      const intl = util.intl;
      stringResult = intl.string(util.t.fYfGgK);
    }
    return stringResult;
  }, items);
  const tmp4Result4 = user(onApply[11]);
  return {
    buttonText: memo,
    needsNitro: result,
    handlePressCta: onClose.useCallback(() => {
      if (isTryItOut) {
        const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
        onApply();
      } else if (c7) {
        if (onClose != null) {
          tmp20();
        }
        const result1 = EditCollectiblesActionCreators.navigateToNitroManagement();
      } else {
        if (isShopStandalonePdpMobileEnabled) {
          if (null != selectedSkuId) {
            const obj2 = { skuId: tmp3, analyticsLocations, stageCollectibleChangeForEditProfile: onApply };
            const result2 = openProductDetailsActionSheet.openProductDetailsActionSheetForSku(obj2, "stack");
          }
        }
        if (onClose != null) {
          tmp5();
        }
        const obj4 = {
          analyticsLocations,
          analyticsSource,
          initialProductSkuId: selectedSkuId,
          screen: isTryItOut.SHOP_ALL,
        };
        const result3 = CollectiblesActionCreators.openCollectiblesShopMobile(obj4);
      }
      ActionSheetActionCreatorsDefault.hideActionSheet();
    }, items1),
  };
}
const View = fn(17).View;
let closure_6 = fn(1073).CollectiblesMobileShopScreen;
let closure_7 = fn(1633).MEDIA_PICKER_SEND_BUTTON_SPRING;
const jsx = fn(21).jsx;
let createStyles = fn(5398);
let closure_9 = createStyles.createStyles((arg0) => {
  let num = 12;
  if (arg0) {
    num = 0;
  }
  const obj = {
    buttonRowContainer: {
      flexGrow: 0,
      flexDirection: "row",
      justifyContent: "flex-end",
      paddingHorizontal: num,
      minHeight: 48,
    },
    buttonContainer: null,
  };
  let num2 = 24;
  let num3 = 24;
  if (arg0) {
    num3 = nativeDefault.space.PX_16;
  }
  const rect = {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    marginLeft: num3,
    marginRight: null,
    flexDirection: "column",
    justifyContent: "flex-end",
  };
  if (arg0) {
    num2 = nativeDefault.space.PX_16;
  }
  rect.marginRight = num2;
  obj.buttonContainer = rect;
  return obj;
});
createStyles = fn(5398);
let closure_10 = createStyles.createStyles((arg0) => {
  const obj = {
    footer: {
      borderTopWidth: 1,
      borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
      paddingHorizontal: nativeDefault.space.PX_16,
      paddingTop: nativeDefault.space.PX_12,
      paddingBottom: Math.max(arg0, nativeDefault.space.PX_12),
    },
  };
  return obj;
});
let closure_12 = {
  code: "(function EditCollectiblesCTAButtonTsx1(){let[shouldShowButton,APPLY_BUTTON_BOUNCE_DISTANCE,APPLY_BUTTON_SCALE_TRANSITION,reducedMotion,withSpring,MEDIA_PICKER_SEND_BUTTON_SPRING]=this.__closure;const targetTranslateY=shouldShowButton.get()?0:APPLY_BUTTON_BOUNCE_DISTANCE;const targetScale=shouldShowButton.get()?1:APPLY_BUTTON_SCALE_TRANSITION;return{transform:[{translateY:reducedMotion?targetTranslateY:withSpring(targetTranslateY,MEDIA_PICKER_SEND_BUTTON_SPRING)},{scale:reducedMotion?targetScale:withSpring(targetScale,MEDIA_PICKER_SEND_BUTTON_SPRING)}]};})",
};
let closure_13 = {
  code: "(function EditCollectiblesCTAButtonTsx2(){let[shouldShowButton]=this.__closure;return{pointerEvents:shouldShowButton.get()?'box-none':'none'};})",
};
let closure_14 = {
  code: "(function EditCollectiblesCTAButtonTsx3(){let[shouldShowButton,reducedMotion,withSpring,MEDIA_PICKER_SEND_BUTTON_SPRING]=this.__closure;const targetOpacity=shouldShowButton.get()?1:0;return{opacity:reducedMotion?targetOpacity:withSpring(targetOpacity,{...MEDIA_PICKER_SEND_BUTTON_SPRING,overshootClamping:true})};})",
};
const memoResult = noop.memo(function EditCollectiblesCTAButton(onLayout) {
  ({ selectedSkuId, isUserProfileEditingRefresh } = onLayout);
  ({ user, currentSkuId, isTryItOut, onApply, onClose, analyticsLocations, analyticsSource } = onLayout);
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  _require = undefined;
  const tmp = closure_9(isUserProfileEditingRefresh);
  items = [c5];
  const stateFromStores = require("initialize").useStateFromStores(items, () => _undefined5.useReducedMotion);
  _require = tmp6;
  let obj = require("initialize");
  const sharedValue = require("../../../../_runtime/metro/01662__.js").useSharedValue(false);
  const items1 = [selectedSkuId !== currentSkuId, sharedValue];
  const effect = noop.useEffect(() => {
    const result = _undefined2.set(c0);
  }, items1);
  const obj2 = require("../../../../_runtime/metro/01662__.js");
  const items2 = [closure_12, sharedValue, 60, 0.9, stateFromStores, require("spring/spring").withSpring, closure_7];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16] = items2;
  class EditCollectiblesCTAButtonTsx1 {
    constructor() {
      obj = closure_0;
      num = 0;
      if (!closure_0.get()) {
        num = closure_1;
      }
      num2 = 1;
      if (!obj.get()) {
        num2 = closure_2;
      }
      tmp2 = num;
      tmp = closure_3;
      if (!closure_3) {
        tmp3 = closure_4;
        tmp4 = closure_5;
        tmp2 = closure_4(num, closure_5);
      }
      items = [,];
      items[0] = { translateY: tmp2 };
      tmp5 = num2;
      if (!tmp) {
        tmp6 = closure_4;
        tmp7 = closure_5;
        tmp5 = closure_4(num2, closure_5);
      }
      items[1] = { scale: tmp5 };
      return { transform: items };
    }
  }
  const items3 = [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16];
  EditCollectiblesCTAButtonTsx1.__closure = items3;
  EditCollectiblesCTAButtonTsx1.__workletHash = 3346300187216;
  EditCollectiblesCTAButtonTsx1.__initData = tmp10;
  const animatedStyle = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    EditCollectiblesCTAButtonTsx1,
  );
  const obj3 = require("../../../../_runtime/metro/01662__.js");
  const items4 = [closure_13, sharedValue];
  _require = undefined;
  [tmp18, tmp19] = items4;
  class EditCollectiblesCTAButtonTsx2 {
    constructor() {
      pointerEvents = "none";
      if (closure_0.get()) {
        pointerEvents = "box-none";
      }
      return { pointerEvents };
    }
  }
  const items5 = [tmp19];
  EditCollectiblesCTAButtonTsx2.__closure = items5;
  EditCollectiblesCTAButtonTsx2.__workletHash = 2472922412820;
  EditCollectiblesCTAButtonTsx2.__initData = tmp18;
  const animatedProps = require("../../../../_runtime/metro/01662__.js").useAnimatedProps(
    EditCollectiblesCTAButtonTsx2,
  );
  const tmp4Result = require("../../../../_runtime/metro/01662__.js");
  const items6 = [closure_14, sharedValue, stateFromStores, require("spring/spring").withSpring, closure_7];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp21, tmp22, tmp23, tmp24, tmp25] = items6;
  class EditCollectiblesCTAButtonTsx3 {
    constructor() {
      num = 0;
      if (closure_0.get()) {
        num = 1;
      }
      opacity = num;
      if (!closure_1) {
        tmp2 = closure_2;
        obj = {};
        tmp3 = closure_3;
        tmp4 = obj;
        merged = Object.assign(closure_3);
        flag = true;
        obj.overshootClamping = true;
        opacity = closure_2(num, obj);
      }
      return { opacity };
    }
  }
  const items7 = [tmp22, tmp23, tmp24, tmp25];
  EditCollectiblesCTAButtonTsx3.__closure = items7;
  EditCollectiblesCTAButtonTsx3.__workletHash = 13264991240196;
  EditCollectiblesCTAButtonTsx3.__initData = tmp21;
  const animatedStyle1 = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    EditCollectiblesCTAButtonTsx3,
  );
  const tmp4Result2 = require("../../../../_runtime/metro/01662__.js");
  ({ buttonText, needsNitro, handlePressCta } = useEditCollectiblesCTA({
    user,
    selectedSkuId,
    isTryItOut,
    onApply,
    onClose,
    analyticsLocations,
    analyticsSource,
  }));
  const obj4 = {
    style: null,
    animatedProps,
    accessibilityElementsHidden: selectedSkuId === currentSkuId,
    importantForAccessibility: null,
    onLayout: null,
    children: null,
  };
  const items8 = [tmp.buttonContainer, animatedStyle1];
  obj4.style = items8;
  let str = "no-hide-descendants";
  if (selectedSkuId !== currentSkuId) {
    str = "auto";
  }
  obj4.importantForAccessibility = str;
  obj4.onLayout = onLayout.onLayout;
  const obj5 = { style: null, pointerEvents: "box-none", children: null };
  const items9 = [tmp.buttonRowContainer, animatedStyle, { marginBottom: useSafeAreaInsetsDefault().bottom }];
  obj5.style = items9;
  let str2 = "primary";
  if (needsNitro) {
    str2 = "active";
  }
  const obj6 = { variant: str2, onPress: handlePressCta, size: null, text: null, grow: true };
  let str3 = "md";
  if (isUserProfileEditingRefresh) {
    str3 = "lg";
  }
  obj6.size = str3;
  obj6.text = buttonText;
  obj5.children = jsx(require("components/Button/Button").Button, {
    variant: str2,
    onPress: handlePressCta,
    size: null,
    text: null,
    grow: true,
  });
  obj4.children = jsx(_modDef1662.View, { style: null, pointerEvents: "box-none", children: null });
  return jsx(_modDef1662.View, {
    style: null,
    animatedProps,
    accessibilityElementsHidden: selectedSkuId === currentSkuId,
    importantForAccessibility: null,
    onLayout: null,
    children: null,
  });
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/EditCollectiblesCTAButton.tsx");

export default memoResult;
export const EditCollectiblesAccessibleFooterButton = noop.memo(
  function EditCollectiblesAccessibleFooterButton(selectedSkuId) {
    selectedSkuId = selectedSkuId.selectedSkuId;
    ({ user, currentSkuId, isTryItOut, onApply, onClose, analyticsLocations, analyticsSource } = selectedSkuId);
    const tmp3 = useEditCollectiblesCTA({
      user,
      selectedSkuId,
      isTryItOut,
      onApply,
      onClose,
      analyticsLocations,
      analyticsSource,
    });
    let buttonText = tmp3.buttonText;
    const obj = { style: closure_10(useSafeAreaInsetsDefault().bottom).footer, children: null };
    ({ needsNitro, handlePressCta } = tmp3);
    let str = "primary";
    if (needsNitro) {
      str = "primary";
      if (!tmp4) {
        str = "active";
      }
    }
    const obj2 = { variant: str, onPress: handlePressCta, size: "lg", text: null, disabled: null, grow: true };
    if (selectedSkuId === currentSkuId) {
      const intl = util.intl;
      buttonText = intl.string(util.t.Jh8fJz);
    }
    obj2.text = buttonText;
    obj2.disabled = selectedSkuId === currentSkuId;
    obj.children = jsx(components_Button_Button.Button, {
      variant: str,
      onPress: handlePressCta,
      size: "lg",
      text: null,
      disabled: null,
      grow: true,
    });
    return <View style={closure_10(useSafeAreaInsetsDefault().bottom).footer}>{null}</View>;
  },
);
