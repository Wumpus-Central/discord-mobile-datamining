// === Module 7289: ? ===

// Module 7289
import ComposedGestureName from "ComposedGestureName" /* 7251 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7260 */;
import _mod7277 from "module_7277" /* 7277 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7277.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}