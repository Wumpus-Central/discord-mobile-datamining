// === Module 7087: ? ===

// Module 7087
import ComposedGestureName from "ComposedGestureName" /* 7055 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7064 */;
import _mod7081 from "module_7081" /* 7081 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useFlingGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7081.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}