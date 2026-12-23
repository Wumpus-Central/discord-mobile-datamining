// === Module 7282: transformLongPressProps ===

// Module 7282 (transformLongPressProps)
import ComposedGestureName from "ComposedGestureName" /* 7249 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7258 */;
import _mod7275 from "module_7275" /* 7275 */;

require = arg1;
const dependencyMap = arg6;
function transformLongPressProps(shouldCancelWhenOutside) {
  if (undefined === shouldCancelWhenOutside.shouldCancelWhenOutside) {
    shouldCancelWhenOutside.shouldCancelWhenOutside = true;
  }
  return shouldCancelWhenOutside;
}
const items = [["minDuration", "minDurationMs"], ["maxDistance", "maxDist"]];
const map = new Map(items);
let closure_4 = {};

export function useLongPressGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_4;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp, map, transformLongPressProps);
  return _mod7275.useGesture(ComposedGestureName.SingleGestureName.LongPress, clonedAndRemappedConfig);
}