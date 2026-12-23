// discord_app/modules/conjure/shared/native/AnimatedPressableOpacity.tsx
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import 01662__ from "../../../../../_runtime/metro/01662__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
let closure_4 = module_1662.createAnimatedComponent(fn(17).Pressable);
let closure_5 = { code: "(function AnimatedPressableOpacityTsx1(){let[pressed,PRESSED_OPACITY]=this.__closure;return{opacity:1-pressed.get()*(1-PRESSED_OPACITY)};})" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/shared/native/AnimatedPressableOpacity.tsx");

export default function AnimatedPressableOpacity(onPressIn) {
  onPressIn = onPressIn.onPressIn;
  _require = onPressIn;
  const onPressOut = onPressIn.onPressOut;
  const merged = Object.assign(onPressIn, Object.assign({ style: 0, onPressIn: 0, onPressOut: 0 }));
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  items = [onPressIn, sharedValue];
  const items1 = [onPressOut, sharedValue];
  const callback = sharedValue.useCallback((arg0) => {
    const result = sharedValue.set(timing_timing.withTiming(1, timingPresets.timingFast));
    if (c0 != null) {
      tmp2(arg0);
    }
  }, items);
  const callback1 = sharedValue.useCallback((arg0) => {
    const result = sharedValue.set(timing_timing.withTiming(0, timingPresets.timingFast));
    if (c1 != null) {
      tmp2(arg0);
    }
  }, items1);
  const obj = require("../../../../../_runtime/metro/01662__.js");
  const items2 = [closure_5, sharedValue, 0.5];
  _require = undefined;
  dependencyMap = undefined;
  [tmp5, tmp6, tmp7] = items2;
  class AnimatedPressableOpacityTsx1 {
    constructor() {
      obj = { opacity: 1 - closure_0.get() * (1 - closure_1) };
      return obj;
    }
  }
  const items3 = [tmp6, tmp7];
  AnimatedPressableOpacityTsx1.__closure = items3;
  AnimatedPressableOpacityTsx1.__workletHash = 9343449537480;
  AnimatedPressableOpacityTsx1.__initData = tmp5;
  const obj3 = {};
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(AnimatedPressableOpacityTsx1);
  const merged1 = Object.assign(merged);
  const items4 = [onPressIn.style, animatedStyle];
  obj3.style = items4;
  obj3.onPressIn = callback;
  obj3.onPressOut = callback1;
  return <closure_4 />;
};