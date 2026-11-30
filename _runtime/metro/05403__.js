// === Module 5403: ? ===

// Module 5403
import ComposedGestureName from "ComposedGestureName" /* 5366 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 5375 */;
import _mod5392 from "module_5392" /* 5392 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod5392.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}