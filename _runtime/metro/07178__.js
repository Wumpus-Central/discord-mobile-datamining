// === Module 7178: ? ===

// Module 7178
import ComposedGestureName from "ComposedGestureName" /* 7153 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7162 */;
import _mod7179 from "module_7179" /* 7179 */;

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
  return _mod7179.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}