// discord_app/modules/media_viewer/native/useEntranceAnimation.tsx
import _mod1713 from "../../../../_runtime/metro/01713__.js";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
let obj = { duration: 300, easing: fn(1189).STANDARD_EASING };
let closure_5 = {
  code: "(function useEntranceAnimationTsx1(){let[scheduleOnRN,incrementLoads]=this.__closure;scheduleOnRN(incrementLoads);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/useEntranceAnimation.tsx");

export function useEntranceAnimation(entranceAnimationDriver) {
  [tmp2, dependencyMap] = callback(noop.useState(0), 2);
  callback = noop.useCallback(() => {
    dependencyMap((arg0) => arg0 + 1);
  }, []);
  items = [entranceAnimationDriver];
  let items1 = [callback, entranceAnimationDriver];
  const handleLoadStart = noop.useCallback(() => {
    obj = timing_timing;
    const result = entranceAnimationDriver.set(obj.withTiming(1, obj));
  }, items);
  const handleError = noop.useCallback(() => {
    if (1 !== entranceAnimationDriver.get()) {
      const obj2 = timing_timing;
      items = [closure_5, _mod1713.scheduleOnRN, callback];
      c0 = undefined;
      c1 = undefined;
      [tmp9, tmp10, tmp11] = items;
      function useEntranceAnimationTsx1() {
        _undefined(c1);
      }
      const items1 = [tmp10, tmp11];
      useEntranceAnimationTsx1.__closure = items1;
      useEntranceAnimationTsx1.__workletHash = 7358816578862;
      useEntranceAnimationTsx1.__initData = tmp9;
      const result = entranceAnimationDriver.set(
        obj2.withTiming(1, entranceAnimationDriver, "respect-motion-settings", useEntranceAnimationTsx1),
      );
    } else {
      callback();
    }
  }, items1);
  return { loads, handleLoadStart, handleError, handleLoad: handleError };
}
