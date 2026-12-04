// === Module 7080: ? ===

// Module 7080
import ComposedGestureName from "ComposedGestureName" /* 7055 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7064 */;
import _mod7081 from "module_7081" /* 7081 */;

require = arg1;
const dependencyMap = arg6;
function transformTapProps(shouldCancelWhenOutside) {
  if (undefined === shouldCancelWhenOutside.shouldCancelWhenOutside) {
    shouldCancelWhenOutside.shouldCancelWhenOutside = true;
  }
  return shouldCancelWhenOutside;
}
const items = [["maxDistance", "maxDist"], ["maxDuration", "maxDurationMs"], ["maxDelay", "maxDelayMs"]];
const map = new Map(items);
let closure_4 = {};

export function useTapGesture() {
  let tmp = tmp82Result;
  if (tmp82Result === undefined) {
    tmp = closure_4;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp, map, transformTapProps);
  return _mod7081.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}