// === Module 7208: ? ===

// Module 7208
import ComposedGestureName from "ComposedGestureName" /* 7171 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7180 */;
import _mod7197 from "module_7197" /* 7197 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7197.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}