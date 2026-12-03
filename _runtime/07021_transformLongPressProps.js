// === Module 7021: transformLongPressProps ===

// Module 7021 (transformLongPressProps)
import ComposedGestureName from "ComposedGestureName" /* 6988 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 6997 */;
import _mod7014 from "module_7014" /* 7014 */;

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
  return _mod7014.useGesture(ComposedGestureName.SingleGestureName.LongPress, clonedAndRemappedConfig);
}