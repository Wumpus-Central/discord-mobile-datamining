// === Module 7287: ? ===

// Module 7287
import ComposedGestureName from "ComposedGestureName" /* 7249 */;
import resolveInternalConfigProps from "resolveInternalConfigProps" /* 7258 */;
import _mod7275 from "module_7275" /* 7275 */;

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7275.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}