// === Module 7066: ? ===

// Module 7066
import ComposedGestureName from "ComposedGestureName" /* 7028 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7037 */;
import _mod7054 from "module_7054" /* 7054 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7054.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}