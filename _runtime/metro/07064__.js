// === Module 7064: ? ===

// Module 7064
import ComposedGestureName from "ComposedGestureName" /* 7032 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7041 */;
import _mod7058 from "module_7058" /* 7058 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useFlingGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7058.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}