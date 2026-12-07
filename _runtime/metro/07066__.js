// === Module 7066: ? ===

// Module 7066
import ComposedGestureName from "ComposedGestureName" /* 7029 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7038 */;
import _mod7055 from "module_7055" /* 7055 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7055.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}