// === Module 7181: ? ===

// Module 7181
import ComposedGestureName from "ComposedGestureName" /* 7156 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7165 */;
import _mod7182 from "module_7182" /* 7182 */;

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
  return _mod7182.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}