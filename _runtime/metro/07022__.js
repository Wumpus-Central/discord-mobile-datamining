// === Module 7022: ? ===

// Module 7022
import ComposedGestureName from "ComposedGestureName" /* 6985 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 6994 */;
import _mod7011 from "module_7011" /* 7011 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7011.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}