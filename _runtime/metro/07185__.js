// === Module 7185: ? ===

// Module 7185
import ComposedGestureName from "ComposedGestureName" /* 7153 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7162 */;
import _mod7179 from "module_7179" /* 7179 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useFlingGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7179.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}