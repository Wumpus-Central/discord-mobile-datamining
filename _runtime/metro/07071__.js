// === Module 7071: ? ===

// Module 7071
import ComposedGestureName from "ComposedGestureName" /* 7046 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7055 */;
import _mod7072 from "module_7072" /* 7072 */;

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
  return _mod7072.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}