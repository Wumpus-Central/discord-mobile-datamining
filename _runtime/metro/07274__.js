// === Module 7274: ? ===

// Module 7274
import ComposedGestureName from "ComposedGestureName" /* 7249 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7258 */;
import _mod7275 from "module_7275" /* 7275 */;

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
  return _mod7275.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}