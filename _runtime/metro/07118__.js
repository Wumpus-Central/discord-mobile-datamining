// === Module 7118: ? ===

// Module 7118
import ComposedGestureName from "ComposedGestureName" /* 7080 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7089 */;
import _mod7106 from "module_7106" /* 7106 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7106.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}