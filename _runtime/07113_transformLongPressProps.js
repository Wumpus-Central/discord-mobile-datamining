// === Module 7113: transformLongPressProps ===

// Module 7113 (transformLongPressProps)
import ComposedGestureName from "ComposedGestureName" /* 7080 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7089 */;
import _mod7106 from "module_7106" /* 7106 */;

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
  return _mod7106.useGesture(ComposedGestureName.SingleGestureName.LongPress, clonedAndRemappedConfig);
}