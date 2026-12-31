// === Module 12316: pip/usePIPAvoidanceSpecs ===

// Module 12316 (pip/usePIPAvoidanceSpecs)
import _mod1662 from "module_1662" /* 1662 */;
import cheapWorkletShallowEqual from "cheapWorkletShallowEqual" /* 10149 */;
import useAnimatedKeyboardHeightDefault from "useAnimatedKeyboardHeight" /* 11359 */;
import updateSharedValueIfChangedDefault from "updateSharedValueIfChanged" /* 11502 */;
import getPIPBottomOffsetForPIPModeDefault from "getPIPBottomOffsetForPIPMode" /* 12317 */;
import useScreenNameSharedValue from "useScreenNameSharedValue" /* 12318 */;
import getAdjustedBottomOffsetsDefault from "getAdjustedBottomOffsets" /* 12319 */;
import size from "module_2" /* 2 */;

const useScreenNameSharedValueDefault = useScreenNameSharedValue;

let closure_3 = { code: "(function usePIPAvoidanceSpecsTsx1(){let[keyboardHeight,workletSafeAreaBottom,screenName]=this.__closure;return{keyboardHeight:keyboardHeight.get(),safeAreaBottom:workletSafeAreaBottom,screenName:screenName.get()};})" };
let closure_4 = { code: "(function usePIPAvoidanceSpecsTsx2(props,previous){let[cheapWorkletShallowEqual,getPIPBottomOffsetForPIPMode,getAdjustedBottomOffsets,updateSharedValueIfChanged,pipAvoidanceSpecs]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{keyboardHeight:keyboardHeight,safeAreaBottom:safeAreaBottom,screenName:screenName}=props;const screenBottomOffset=getPIPBottomOffsetForPIPMode(screenName);const{bottomOffset:bottomOffset}=getAdjustedBottomOffsets({screenBottomOffset:screenBottomOffset,safeAreaBottom:safeAreaBottom,keyboardHeight:keyboardHeight});updateSharedValueIfChanged(pipAvoidanceSpecs,{top:0,bottom:bottomOffset});})" };
const result = size.fileFinishedImporting("modules/activities/panel/native/pip/usePIPAvoidanceSpecs.tsx");

export default function usePIPAvoidanceSpecs(safeAreaBottom) {
  let obj = _mod1662;
  const tmp4 = getPIPBottomOffsetForPIPModeDefault;
  let rect = { top: 0, bottom: null };
  rect.bottom = getAdjustedBottomOffsetsDefault({ screenBottomOffset: tmp4(useScreenNameSharedValue.getCurrentScreenName()), safeAreaBottom: safeAreaBottom.bottom, keyboardHeight: 0 }).bottomOffset;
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
  const items2 = [closure_4, cheapWorkletShallowEqual.cheapWorkletShallowEqual, getPIPBottomOffsetForPIPModeDefault, getAdjustedBottomOffsetsDefault, updateSharedValueIfChangedDefault, sharedValue];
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
};