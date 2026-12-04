// === Module 7078: ? ===

// Module 7078
import ComposedGestureName from "ComposedGestureName" /* 7053 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7062 */;
import _mod7079 from "module_7079" /* 7079 */;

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
  return _mod7079.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}