// _runtime/metro/07118__.js
import ComposedGestureName from "../07080_ComposedGestureName.js";
import resolveInternalConfigProps from "../07089_resolveInternalConfigProps.js";
import _mod7106 from "07106__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7106.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
