// === Module 7119: transformLongPressProps ===

// Module 7119 (transformLongPressProps)
import ComposedGestureName from "ComposedGestureName" /* 7086 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7095 */;
import _mod7112 from "module_7112" /* 7112 */;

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
  return _mod7112.useGesture(ComposedGestureName.SingleGestureName.LongPress, clonedAndRemappedConfig);
}