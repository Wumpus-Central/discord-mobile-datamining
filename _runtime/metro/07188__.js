// === Module 7188: ? ===

// Module 7188
import ComposedGestureName from "ComposedGestureName" /* 7150 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7159 */;
import _mod7176 from "module_7176" /* 7176 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7176.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}