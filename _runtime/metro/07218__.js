// === Module 7218: ? ===

// Module 7218
import ComposedGestureName from "ComposedGestureName" /* 7181 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7190 */;
import _mod7207 from "module_7207" /* 7207 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7207.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}