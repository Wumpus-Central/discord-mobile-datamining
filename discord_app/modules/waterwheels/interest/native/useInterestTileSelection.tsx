// discord_app/modules/waterwheels/interest/native/useInterestTileSelection.tsx
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const InterestGamePickerConstants = fn(18501);
let closure_3 = { stiffness: 600, damping: 36, mass: 1, overshootClamping: true };
let closure_4 = { stiffness: 480, damping: 32, mass: 0.7, overshootClamping: false };
let items = [
  {
    code: "(function interestTileFrame_useInterestTileSelectionTsx1(depth,selected,pixelRatio,reduceMotion){let[STROKE_LEAD,GRID_SELECTED_BORDER_WIDTH,PEAK_STROKE_RATIO,GRID_SELECTED_GAP_WIDTH,PRESS_SCALE,EDGE_FADE_DEPTH]=this.__closure;const d=reduceMotion?0:Math.min(1,Math.max(0,depth));const lead=Math.min(1,d+STROKE_LEAD*Math.sin(Math.PI*d));const reveal=selected?1:lead;const stroke=GRID_SELECTED_BORDER_WIDTH*(1+(PEAK_STROKE_RATIO-1)*lead)*reveal;const artInset=(GRID_SELECTED_BORDER_WIDTH+GRID_SELECTED_GAP_WIDTH)*reveal;return{scale:1-(1-PRESS_SCALE)*d,stroke:Math.round(stroke*pixelRatio)/pixelRatio,artInset:Math.round(artInset*pixelRatio)/pixelRatio,edgeOpacity:selected?0:1-Math.min(1,d/EDGE_FADE_DEPTH)};})",
  },
  0.06,
  InterestGamePickerConstants.GRID_SELECTED_BORDER_WIDTH,
  1.1875,
  InterestGamePickerConstants.GRID_SELECTED_GAP_WIDTH,
  0.98,
  0.2,
];
let closure_129_0;
let closure_129_1;
let closure_129_2;
let closure_129_3;
let closure_129_4;
let closure_129_5;
[tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9] = items;
function interestTileFrame(arg0, arg1, arg2, arg3) {
  let num = 0;
  if (!arg3) {
    const _Math = Math;
    const _Math2 = Math;
    num = Math.min(1, Math.max(0, arg0));
  }
  const bound = Math.min(1, num + require * Math.sin(Math.PI * num));
  let num3 = 1;
  if (!arg1) {
    num3 = bound;
  }
  const obj = {
    scale: 1 - (1 - closure_4) * num,
    stroke: Math.round(dependencyMap * (1 + (noop - 1) * bound) * num3 * arg2) / arg2,
    artInset: Math.round((dependencyMap + closure_3) * num3 * arg2) / arg2,
    edgeOpacity: null,
  };
  let num4 = 0;
  if (!arg1) {
    const _Math3 = Math;
    num4 = 1 - Math.min(1, num / closure_5);
  }
  obj.edgeOpacity = num4;
  return obj;
}
let items1 = [tmp4, tmp5, tmp6, tmp7, tmp8, tmp9];
interestTileFrame.__closure = items1;
interestTileFrame.__workletHash = 9908915884793;
interestTileFrame.__initData = tmp3;
let closure_5 = {
  code: "(function useInterestTileSelectionTsx2(finished){let[motionActive,visualSelected,selectionTarget]=this.__closure;if(finished){motionActive.set(false);visualSelected.set(selectionTarget.get());}})",
};
let closure_6 = {
  code: "(function useInterestTileSelectionTsx3(){let[withSpring,RELEASE_SPRING,_worklet_17397616524151_init_data,motionActive,visualSelected,selectionTarget]=this.__closure;return withSpring(0,RELEASE_SPRING,'respect-motion-settings',function useInterestTileSelectionTsx2Factory([_worklet_17397616524151_init_data,motionActive,visualSelected,selectionTarget]){const useInterestTileSelectionTsx2=function(finished){if(finished){motionActive.set(false);visualSelected.set(selectionTarget.get());}};useInterestTileSelectionTsx2.__closure=[motionActive,visualSelected,selectionTarget];useInterestTileSelectionTsx2.__workletHash=17397616524151;useInterestTileSelectionTsx2.__initData=_worklet_17397616524151_init_data;return useInterestTileSelectionTsx2;}([_worklet_17397616524151_init_data,motionActive,visualSelected,selectionTarget]));})",
};
let closure_7 = {
  code: "(function useInterestTileSelectionTsx4(finished){let[visualSelected,selectionTarget]=this.__closure;if(finished){visualSelected.set(selectionTarget.get());}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/useInterestTileSelection.tsx");

export default function useInterestTileSelection(selected) {
  selected = selected.selected;
  _require = selected;
  const unavailable = selected.unavailable;
  const reduceMotion = selected.reduceMotion;
  noop = reduceMotion;
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  let obj = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(selected);
  c4 = sharedValue1;
  let obj2 = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(selected);
  c5 = sharedValue2;
  let obj3 = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue3 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(false);
  noop.useRef(false);
  noop.useRef(0);
  noop.useRef(null);
  noop.useRef(selected);
  const callback = noop.useCallback(() => {
    if (null != ref3.current) {
      const _clearTimeout = clearTimeout;
      clearTimeout(ref3.current);
      ref3.current = null;
    }
  }, []);
  items = [sharedValue3, require("spring/spring").withSpring, c4, c5, sharedValue3, sharedValue1, sharedValue2];
  _require = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12] = items;
  function useInterestTileSelectionTsx3() {
    items = [c2, c3, c4, c5];
    [tmp2, tmp3, tmp4, tmp5] = items;
    function useInterestTileSelectionTsx2(arg0) {
      if (arg0) {
        const result = current.set(false);
        const result1 = closure_1_1.set(closure_1_2.get());
      }
    }
    const items1 = [tmp3, tmp4, tmp5];
    useInterestTileSelectionTsx2.__closure = items1;
    useInterestTileSelectionTsx2.__workletHash = 17397616524151;
    useInterestTileSelectionTsx2.__initData = tmp2;
    return current(0, c1, "respect-motion-settings", useInterestTileSelectionTsx2);
  }
  let items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12];
  useInterestTileSelectionTsx3.__closure = items1;
  useInterestTileSelectionTsx3.__workletHash = 17098491550565;
  useInterestTileSelectionTsx3.__initData = tmp6;
  const items2 = [sharedValue3, sharedValue2, sharedValue1];
  const callback1 = noop.useCallback(useInterestTileSelectionTsx3, items2);
  const items3 = [callback];
  const effect = obj5.useEffect(() => callback, items3);
  const items4 = [callback, sharedValue, sharedValue3, reduceMotion, callback1, selected, sharedValue2, sharedValue1];
  const effect1 = obj5.useEffect(() => {
    ref4.current = current;
    let result = _undefined3.set(current);
    if (c2) {
      const result1 = sharedValue3.set(false);
      const result2 = _undefined.set(0);
      const result3 = _undefined2.set(current);
    } else if (ref4.current !== current) {
      if (ref.current) {
        callback();
        tmp33.current = false;
        const _Date = Date;
        const diff = Date.now() - ref2.current;
        const obj2 = timing_timing;
        let num = 45;
        if (diff < 120) {
          num = 32;
        }
        const obj3 = { duration: num };
        items = [ref, _undefined2, _undefined3];
        [tmp18, tmp19, tmp20] = items;
        function useInterestTileSelectionTsx4(arg0) {
          if (arg0) {
            const result = current.set(closure_1_1.get());
          }
        }
        const items1 = [tmp19, tmp20];
        useInterestTileSelectionTsx4.__closure = items1;
        useInterestTileSelectionTsx4.__workletHash = 3770766739062;
        useInterestTileSelectionTsx4.__initData = tmp18;
        const obj = _mod1659;
        const result4 = _undefined.set(
          obj.withSequence(
            obj2.withTiming(1, obj3, "respect-motion-settings", useInterestTileSelectionTsx4),
            callback1(),
          ),
        );
        const withTimingResult = obj2.withTiming(1, obj3, "respect-motion-settings", useInterestTileSelectionTsx4);
      } else if (!sharedValue3.get()) {
        const result5 = _undefined2.set(current);
      }
    }
  }, items4);
  const items5 = [callback, sharedValue, sharedValue3, reduceMotion, unavailable];
  const items6 = [callback, sharedValue, callback1];
  const callback2 = obj5.useCallback(() => {
    let tmp = c1;
    if (!c1) {
      tmp = c2;
    }
    if (!tmp) {
      callback();
      closure_7.current = true;
      const _Date = Date;
      closure_8.current = Date.now();
      const result = sharedValue3.set(true);
      const obj = _mod1659;
      const withSpringResult = spring_spring.withSpring(0.65, closure_3);
      const obj4 = { duration: 330, easing: null };
      const Easing = _mod1659.Easing;
      obj4.easing = Easing.out(_mod1659.Easing.cubic);
      const result1 = _undefined.set(obj.withSequence(withSpringResult, timing_timing.withTiming(1, obj4)));
    }
  }, items5);
  const callback3 = obj5.useCallback((arg0) => {
    if (ref.current) {
      callback();
      const _setTimeout = setTimeout;
      closure_9.current = setTimeout(() => {
        ref3.current = null;
        ref.current = false;
        const result = _undefined.set(callback1());
      }, arg0);
    }
  }, items6);
  const items7 = [callback3];
  const items8 = [callback3];
  const callback4 = obj5.useCallback(() => callback3(50), items7);
  let obj4 = require("../../../../../_runtime/metro/01659__.js");
  return {
    depth: sharedValue,
    visualSelected: sharedValue1,
    pressIn: callback2,
    pressOut: callback4,
    press: noop.useCallback(() => callback3(250), items8),
  };
}
export { interestTileFrame };
