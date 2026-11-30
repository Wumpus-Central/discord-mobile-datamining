// === Module 5399: transformLongPressProps ===

// Module 5399 (transformLongPressProps)
import ComposedGestureName from "ComposedGestureName" /* 5366 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 5375 */;
import _mod5392 from "module_5392" /* 5392 */;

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
  return _mod5392.useGesture(ComposedGestureName.SingleGestureName.LongPress, clonedAndRemappedConfig);
}