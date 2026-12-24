// discord_app/modules/user_settings/profiles/native/useCosmeticSheetPreviewAnimation.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../action_sheet/native/ActionSheetStore.tsx";

const require = globalThis.__r;

require = fn;
const xl = nativeDefault.radii.xl;
const PX_16 = nativeDefault.space.PX_16;
const CLAMP = fn(1662).Extrapolation.CLAMP;
let closure_7 = {
  code: "(function useCosmeticSheetPreviewAnimationTsx1(){let[containerWidth,PREVIEW_SIDE_MARGIN,progress]=this.__closure;var _containerWidth;const width=(_containerWidth=containerWidth)!==null&&_containerWidth!==void 0?_containerWidth:0;const margin=PREVIEW_SIDE_MARGIN*progress.get();return width>0?(width-margin*2)/width:1;})",
};
let closure_8 = {
  code: "(function useCosmeticSheetPreviewAnimationTsx2(){let[scrollPosition,previewTop,progress,scale]=this.__closure;return{transform:[{translateY:(scrollPosition.get()-previewTop.get())*progress.get()},{scale:scale.get()}]};})",
};
let closure_9 = {
  code: "(function useCosmeticSheetPreviewAnimationTsx3(){let[PREVIEW_CORNER_RADIUS,scale]=this.__closure;const radius=PREVIEW_CORNER_RADIUS/scale.get();return{borderTopLeftRadius:radius,borderTopRightRadius:radius};})",
};
let closure_10 = {
  code: "(function useCosmeticSheetPreviewAnimationTsx4(){let[previewTop,scrollPosition,progress,PREVIEW_CORNER_RADIUS,PREVIEW_SIDE_MARGIN]=this.__closure;const previewScreenTop=(previewTop.get()-scrollPosition.get())*(1-progress.get());const radius=Math.min(PREVIEW_CORNER_RADIUS,Math.max(0,previewScreenTop+PREVIEW_CORNER_RADIUS));const margin=PREVIEW_SIDE_MARGIN*progress.get();return{top:Math.max(0,previewScreenTop),left:margin,right:margin,borderTopLeftRadius:radius,borderTopRightRadius:radius};})",
};
let closure_11 = {
  code: "(function useCosmeticSheetPreviewAnimationTsx5(){let[progress,headerTranslateY,PROFILE_SELECTOR_FADE_END,interpolate,EXTRAPOLATION_CLAMP,PROFILE_SELECTOR_Z_INDEX]=this.__closure;const currentProgress=progress.get();const isPinned=headerTranslateY.get()>0;const isBehindContent=isPinned?currentProgress>=PROFILE_SELECTOR_FADE_END:currentProgress>0;return{opacity:interpolate(currentProgress,[0,PROFILE_SELECTOR_FADE_END],[1,0],EXTRAPOLATION_CLAMP),zIndex:isBehindContent?0:PROFILE_SELECTOR_Z_INDEX};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/useCosmeticSheetPreviewAnimation.tsx");

export default function useCosmeticSheetPreviewAnimation(arg0) {
  ({ previewTop, scrollPosition } = arg0);
  _require = undefined;
  ({ containerWidth, headerTranslateY } = arg0);
  items = [c3];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    const stack = _undefined4.getStack();
    return stack.some((key) => _undefined(_undefined2[5]).isCosmeticSheetWithProfilePreview(key.key));
  });
  _require = stateFromStores;
  let obj = require("initialize");
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const items1 = [stateFromStores, sharedValue];
  const effect = noop.useEffect(() => {
    let num = 0;
    if (c0) {
      num = 1;
    }
    const result = _undefined2.set(timing_timing.withTiming(num, { duration: 250 }));
  }, items1);
  let obj2 = require("../../../../../_runtime/metro/01662__.js");
  const items2 = [closure_7, containerWidth, c5, sharedValue];
  _require = undefined;
  [tmp7, tmp8, tmp9, tmp10] = items2;
  function useCosmeticSheetPreviewAnimationTsx1() {
    let num = c0;
    if (c0 == null) {
      num = 0;
    }
    let num2 = 1;
    if (num > 0) {
      num2 = (num - 2 * tmp) / num;
    }
    return num2;
  }
  const items3 = [tmp8, tmp9, tmp10];
  useCosmeticSheetPreviewAnimationTsx1.__closure = items3;
  useCosmeticSheetPreviewAnimationTsx1.__workletHash = 481102906587;
  useCosmeticSheetPreviewAnimationTsx1.__initData = tmp7;
  const derivedValue = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    useCosmeticSheetPreviewAnimationTsx1,
  );
  const obj3 = require("../../../../../_runtime/metro/01662__.js");
  const tmp6 = c5;
  const items4 = [closure_8, scrollPosition, previewTop, sharedValue, derivedValue];
  _require = undefined;
  [tmp12, tmp13, tmp14, tmp15, tmp16] = items4;
  function useCosmeticSheetPreviewAnimationTsx2() {
    const obj = { transform: null };
    const obj2 = { translateY: null };
    value = _undefined.get();
    const diff = value - _undefined2.get();
    obj2.translateY = diff * _undefined3.get();
    items = [obj2, { scale: _undefined4.get() }];
    obj.transform = items;
    return obj;
  }
  const items5 = [tmp13, tmp14, tmp15, tmp16];
  useCosmeticSheetPreviewAnimationTsx2.__closure = items5;
  useCosmeticSheetPreviewAnimationTsx2.__workletHash = 9779229070325;
  useCosmeticSheetPreviewAnimationTsx2.__initData = tmp12;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    useCosmeticSheetPreviewAnimationTsx2,
  );
  const tmpResult = require("../../../../../_runtime/metro/01662__.js");
  const items6 = [closure_9, c4, derivedValue];
  _require = undefined;
  [tmp19, tmp20, tmp21] = items6;
  function useCosmeticSheetPreviewAnimationTsx3() {
    const borderTopLeftRadius = c0 / _undefined2.get();
    return { borderTopLeftRadius, borderTopRightRadius: borderTopLeftRadius };
  }
  const items7 = [tmp20, tmp21];
  useCosmeticSheetPreviewAnimationTsx3.__closure = items7;
  useCosmeticSheetPreviewAnimationTsx3.__workletHash = 12635071239155;
  useCosmeticSheetPreviewAnimationTsx3.__initData = tmp19;
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    useCosmeticSheetPreviewAnimationTsx3,
  );
  const tmp18 = c4;
  const tmpResult4 = require("../../../../../_runtime/metro/01662__.js");
  const items8 = [closure_10, previewTop, scrollPosition, sharedValue, tmp18, tmp6];
  _require = undefined;
  [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28] = items8;
  function useCosmeticSheetPreviewAnimationTsx4() {
    value = _undefined.get();
    const diff = value - _undefined2.get();
    const result = diff * (1 - _undefined3.get());
    const bound = Math.min(c3, Math.max(0, result + c3));
    const result1 = c4 * _undefined3.get();
    const rect = {
      top: Math.max(0, result),
      left: result1,
      right: result1,
      borderTopLeftRadius: bound,
      borderTopRightRadius: bound,
    };
    return rect;
  }
  const items9 = [tmp24, tmp25, tmp26, tmp27, tmp28];
  useCosmeticSheetPreviewAnimationTsx4.__closure = items9;
  useCosmeticSheetPreviewAnimationTsx4.__workletHash = 5879568150672;
  useCosmeticSheetPreviewAnimationTsx4.__initData = tmp23;
  const animatedStyle2 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    useCosmeticSheetPreviewAnimationTsx4,
  );
  const tmpResult5 = require("../../../../../_runtime/metro/01662__.js");
  const items10 = [
    closure_11,
    sharedValue,
    headerTranslateY,
    0.5,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    CLAMP,
    2,
  ];
  _require = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36] = items10;
  function useCosmeticSheetPreviewAnimationTsx5() {
    value = _undefined.get();
    if (_undefined2.get() > 0) {
      let tmp2 = value >= c2;
    } else {
      tmp2 = value > 0;
    }
    const obj = { opacity: null, zIndex: null };
    items = [0, c2];
    obj.opacity = _undefined4(value, items, [1, 0], c4);
    let num = 0;
    if (!tmp2) {
      num = c5;
    }
    obj.zIndex = num;
    return obj;
  }
  const items11 = [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36];
  useCosmeticSheetPreviewAnimationTsx5.__closure = items11;
  useCosmeticSheetPreviewAnimationTsx5.__workletHash = 12865456487066;
  useCosmeticSheetPreviewAnimationTsx5.__initData = tmp30;
  const tmpResult6 = require("../../../../../_runtime/metro/01662__.js");
  return {
    isCosmeticSheetOpen: stateFromStores,
    previewAndContentStyle: animatedStyle,
    previewFrameStyle: animatedStyle1,
    previewBackgroundStyle: animatedStyle2,
    profileSelectorStyle: require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
      useCosmeticSheetPreviewAnimationTsx5,
    ),
  };
}
