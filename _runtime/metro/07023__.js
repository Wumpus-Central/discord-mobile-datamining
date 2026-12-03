// === Module 7023: ? ===

// Module 7023
import ComposedGestureName from "ComposedGestureName" /* 6985 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 6994 */;
import _mod7011 from "module_7011" /* 7011 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7011.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}