// === Module 7193: ? ===

// Module 7193
import ComposedGestureName from "ComposedGestureName" /* 7156 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7165 */;
import _mod7182 from "module_7182" /* 7182 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7182.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}