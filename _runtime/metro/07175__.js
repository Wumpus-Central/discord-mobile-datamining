// === Module 7175: ? ===

// Module 7175
import ComposedGestureName from "ComposedGestureName" /* 7150 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7159 */;
import _mod7176 from "module_7176" /* 7176 */;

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
  return _mod7176.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}