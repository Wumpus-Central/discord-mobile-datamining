// === Module 7206: ? ===

// Module 7206
import ComposedGestureName from "ComposedGestureName" /* 7181 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7190 */;
import _mod7207 from "module_7207" /* 7207 */;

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
  return _mod7207.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}