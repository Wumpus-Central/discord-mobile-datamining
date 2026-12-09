// === Module 7079: transformLongPressProps ===

// Module 7079 (transformLongPressProps)
import ComposedGestureName from "ComposedGestureName" /* 7046 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7055 */;
import _mod7072 from "module_7072" /* 7072 */;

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
  return _mod7072.useGesture(ComposedGestureName.SingleGestureName.LongPress, clonedAndRemappedConfig);
}