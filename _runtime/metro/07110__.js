// === Module 7110: ? ===

// Module 7110
import ComposedGestureName from "ComposedGestureName" /* 7085 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7094 */;
import _mod7111 from "module_7111" /* 7111 */;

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
  return _mod7111.useGesture(ComposedGestureName.SingleGestureName.Tap, clonedAndRemappedConfig);
}