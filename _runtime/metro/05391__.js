// === Module 5391: ? ===

// Module 5391
import ComposedGestureName from "ComposedGestureName" /* 5366 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 5375 */;
import _mod5392 from "module_5392" /* 5392 */;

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
  return _mod5392.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}