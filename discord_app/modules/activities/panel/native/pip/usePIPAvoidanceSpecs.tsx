// discord_app/modules/activities/panel/native/pip/usePIPAvoidanceSpecs.tsx
import _mod1662 from "../../../../../../_runtime/metro/01662__.js";
import cheapWorkletShallowEqual from "../../../../reanimated/native/cheapWorkletShallowEqual.tsx";
import useAnimatedKeyboardHeightDefault from "../../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import updateSharedValueIfChangedDefault from "../../../../reanimated/utils/updateSharedValueIfChanged.native.tsx";
import getPIPBottomOffsetForPIPModeDefault from "../../../../panels/morphable/native/getPIPBottomOffsetForPIPMode.tsx";
import useScreenNameSharedValue from "../../../../panels/morphable/native/useScreenNameSharedValue.tsx";
import getAdjustedBottomOffsetsDefault from "../../../../panels/morphable/native/getAdjustedBottomOffsets.tsx";
import size from "../../../../../../_runtime/metro/00002__.js";

const useScreenNameSharedValueDefault = useScreenNameSharedValue;

let closure_3 = {
  code: "(function usePIPAvoidanceSpecsTsx1(){let[keyboardHeight,workletSafeAreaBottom,screenName]=this.__closure;return{keyboardHeight:keyboardHeight.get(),safeAreaBottom:workletSafeAreaBottom,screenName:screenName.get()};})",
};
let closure_4 = {
  code: "(function usePIPAvoidanceSpecsTsx2(props,previous){let[cheapWorkletShallowEqual,getPIPBottomOffsetForPIPMode,getAdjustedBottomOffsets,updateSharedValueIfChanged,pipAvoidanceSpecs]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{keyboardHeight:keyboardHeight,safeAreaBottom:safeAreaBottom,screenName:screenName}=props;const screenBottomOffset=getPIPBottomOffsetForPIPMode(screenName);const{bottomOffset:bottomOffset}=getAdjustedBottomOffsets({screenBottomOffset:screenBottomOffset,safeAreaBottom:safeAreaBottom,keyboardHeight:keyboardHeight});updateSharedValueIfChanged(pipAvoidanceSpecs,{top:0,bottom:bottomOffset});})",
};
const result = size.fileFinishedImporting("modules/activities/panel/native/pip/usePIPAvoidanceSpecs.tsx");

export default function usePIPAvoidanceSpecs(safeAreaBottom) {
  let obj = _mod1662;
  const tmp4 = getPIPBottomOffsetForPIPModeDefault;
  let rect = { top: 0, bottom: null };
  rect.bottom = getAdjustedBottomOffsetsDefault({
    screenBottomOffset: tmp4(useScreenNameSharedValue.getCurrentScreenName()),
    safeAreaBottom: safeAreaBottom.bottom,
    keyboardHeight: 0,
  }).bottomOffset;
  const sharedValue = obj.useSharedValue(rect);
  const tmp4Result = tmp4(useScreenNameSharedValue.getCurrentScreenName());
  const tmp7 = useAnimatedKeyboardHeightDefault();
  const tmp8 = useScreenNameSharedValueDefault();
  items = [_undefined3, tmp7, safeAreaBottom.bottom, tmp8];
  [tmp9, tmp10, tmp11, tmp12] = items;
  function usePIPAvoidanceSpecsTsx1() {
    return { keyboardHeight: _undefined.get(), safeAreaBottom, screenName: _undefined2.get() };
  }
  const items1 = [tmp10, tmp11, tmp12];
  usePIPAvoidanceSpecsTsx1.__closure = items1;
  usePIPAvoidanceSpecsTsx1.__workletHash = 2556146122772;
  usePIPAvoidanceSpecsTsx1.__initData = tmp9;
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
  [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items2;
  function usePIPAvoidanceSpecsTsx2(screenName, arg1) {
    if (!_undefined(screenName, tmp)) {
      ({ keyboardHeight, safeAreaBottom } = screenName);
      const obj = { screenBottomOffset: safeAreaBottom(screenName.screenName), safeAreaBottom, keyboardHeight };
      const rect = { top: 0, bottom: _undefined2(obj).bottomOffset };
      _undefined3(c4, rect);
    }
    tmp = arg1;
  }
  const items3 = [tmp14, tmp15, tmp16, tmp17, tmp18];
  usePIPAvoidanceSpecsTsx2.__closure = items3;
  usePIPAvoidanceSpecsTsx2.__workletHash = 12351742460170;
  usePIPAvoidanceSpecsTsx2.__initData = tmp13;
  const animatedReaction = _mod1662.useAnimatedReaction(usePIPAvoidanceSpecsTsx1, usePIPAvoidanceSpecsTsx2);
  return sharedValue;
}
