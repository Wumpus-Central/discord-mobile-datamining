// === Module 7018: transformLongPressProps ===

// Module 7018 (transformLongPressProps)
import ComposedGestureName from "ComposedGestureName" /* 6985 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 6994 */;
import _mod7011 from "module_7011" /* 7011 */;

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
  return _mod7011.useGesture(ComposedGestureName.SingleGestureName.LongPress, clonedAndRemappedConfig);
}