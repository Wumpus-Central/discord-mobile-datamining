// === Module 7290: ? ===

// Module 7290
import ComposedGestureName from "ComposedGestureName" /* 7252 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7261 */;
import _mod7278 from "module_7278" /* 7278 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7278.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}