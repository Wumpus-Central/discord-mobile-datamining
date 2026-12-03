// === Module 7013: ? ===

// Module 7013
import ComposedGestureName from "ComposedGestureName" /* 6988 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 6997 */;
import _mod7014 from "module_7014" /* 7014 */;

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
  return _mod7014.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}