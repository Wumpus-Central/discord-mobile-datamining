// === Module 7124: ? ===

// Module 7124
import ComposedGestureName from "ComposedGestureName" /* 7086 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7095 */;
import _mod7112 from "module_7112" /* 7112 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7112.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}