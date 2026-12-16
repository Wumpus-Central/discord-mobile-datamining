// === Module 7189: transformLongPressProps ===

// Module 7189 (transformLongPressProps)
import ComposedGestureName from "ComposedGestureName" /* 7156 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7165 */;
import _mod7182 from "module_7182" /* 7182 */;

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
  return _mod7182.useGesture(ComposedGestureName.SingleGestureName.LongPress, clonedAndRemappedConfig);
}