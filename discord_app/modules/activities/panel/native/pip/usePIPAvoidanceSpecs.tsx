// discord_app/modules/activities/panel/native/pip/usePIPAvoidanceSpecs.tsx
import _mod1661 from "../../../../../../_runtime/metro/01661__.js";
import cheapWorkletShallowEqual from "../../../../reanimated/native/cheapWorkletShallowEqual.tsx";
import updateSharedValueIfChangedDefault from "../../../../reanimated/utils/updateSharedValueIfChanged.native.tsx";
import useAnimatedKeyboardHeightDefault from "../../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import getPIPBottomOffsetForPIPModeDefault from "../../../../panels/morphable/native/getPIPBottomOffsetForPIPMode.tsx";
import useScreenNameSharedValueDefault from "../../../../panels/morphable/native/useScreenNameSharedValue.tsx";
import getAdjustedBottomOffsetsDefault from "../../../../panels/morphable/native/getAdjustedBottomOffsets.tsx";
import size from "../../../../../../_runtime/metro/00002__.js";

let closure_3 = {
  code: "(function usePIPAvoidanceSpecsTsx1(){let[keyboardHeight,workletSafeAreaBottom,screenName]=this.__closure;return{keyboardHeight:keyboardHeight.get(),safeAreaBottom:workletSafeAreaBottom,screenName:screenName.get()};})",
};
let closure_4 = {
  code: "(function usePIPAvoidanceSpecsTsx2(props,previous){let[cheapWorkletShallowEqual,getPIPBottomOffsetForPIPMode,getAdjustedBottomOffsets,updateSharedValueIfChanged,pipAvoidanceSpecs]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{keyboardHeight:keyboardHeight,safeAreaBottom:safeAreaBottom,screenName:screenName}=props;const screenBottomOffset=getPIPBottomOffsetForPIPMode(screenName);const{bottomOffset:bottomOffset}=getAdjustedBottomOffsets({screenBottomOffset:screenBottomOffset,safeAreaBottom:safeAreaBottom,keyboardHeight:keyboardHeight});updateSharedValueIfChanged(pipAvoidanceSpecs,{top:0,bottom:bottomOffset});})",
};
const result = size.fileFinishedImporting("modules/activities/panel/native/pip/usePIPAvoidanceSpecs.tsx");

export default function usePIPAvoidanceSpecs(bottom) {
  const sharedValue = _mod1661.useSharedValue({ top: 0, bottom: 0 });
  const tmp5 = useAnimatedKeyboardHeightDefault();
  const tmp6 = useScreenNameSharedValueDefault();
  items = [_undefined3, tmp5, bottom.bottom, tmp6];
  [tmp7, tmp8, tmp9, tmp10] = items;
  function usePIPAvoidanceSpecsTsx1() {
    return { keyboardHeight: _undefined.get(), safeAreaBottom, screenName: _undefined2.get() };
  }
  const items1 = [tmp8, tmp9, tmp10];
  usePIPAvoidanceSpecsTsx1.__closure = items1;
  usePIPAvoidanceSpecsTsx1.__workletHash = 2556146122772;
  usePIPAvoidanceSpecsTsx1.__initData = tmp7;
  const items2 = [
    closure_4,
    cheapWorkletShallowEqual.cheapWorkletShallowEqual,
    getPIPBottomOffsetForPIPModeDefault,
    getAdjustedBottomOffsetsDefault,
    updateSharedValueIfChangedDefault,
    sharedValue,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16] = items2;
  function usePIPAvoidanceSpecsTsx2(screenName, arg1) {
    if (!_undefined(screenName, tmp)) {
      ({ keyboardHeight, safeAreaBottom } = screenName);
      const obj = { screenBottomOffset: safeAreaBottom(screenName.screenName), safeAreaBottom, keyboardHeight };
      const rect = { top: 0, bottom: _undefined2(obj).bottomOffset };
      _undefined3(c4, rect);
    }
    tmp = arg1;
  }
  const items3 = [tmp12, tmp13, tmp14, tmp15, tmp16];
  usePIPAvoidanceSpecsTsx2.__closure = items3;
  usePIPAvoidanceSpecsTsx2.__workletHash = 12351742460170;
  usePIPAvoidanceSpecsTsx2.__initData = tmp11;
  const animatedReaction = _mod1661.useAnimatedReaction(usePIPAvoidanceSpecsTsx1, usePIPAvoidanceSpecsTsx2);
  return sharedValue;
}
