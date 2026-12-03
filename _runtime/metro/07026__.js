// === Module 7026: ? ===

// Module 7026
import ComposedGestureName from "ComposedGestureName" /* 6988 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 6997 */;
import _mod7014 from "module_7014" /* 7014 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7014.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}