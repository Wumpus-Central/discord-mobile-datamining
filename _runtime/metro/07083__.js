// === Module 7083: ? ===

// Module 7083
import ComposedGestureName from "ComposedGestureName" /* 7046 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7055 */;
import _mod7072 from "module_7072" /* 7072 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7072.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}