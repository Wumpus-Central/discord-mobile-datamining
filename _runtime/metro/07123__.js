// === Module 7123: ? ===

// Module 7123
import ComposedGestureName from "ComposedGestureName" /* 7085 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7094 */;
import _mod7111 from "module_7111" /* 7111 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7111.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}