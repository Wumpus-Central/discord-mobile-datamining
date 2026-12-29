// === Module 7277: ? ===

// Module 7277
import ComposedGestureName from "ComposedGestureName" /* 7252 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7261 */;
import _mod7278 from "module_7278" /* 7278 */;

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
  return _mod7278.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}