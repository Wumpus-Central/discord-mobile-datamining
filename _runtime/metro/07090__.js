// === Module 7090: ? ===

// Module 7090
import ComposedGestureName from "ComposedGestureName" /* 7053 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7062 */;
import _mod7079 from "module_7079" /* 7079 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7079.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}