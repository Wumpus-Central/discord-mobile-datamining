// === Module 7010: ? ===

// Module 7010
import ComposedGestureName from "ComposedGestureName" /* 6985 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 6994 */;
import _mod7011 from "module_7011" /* 7011 */;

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
  return _mod7011.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}