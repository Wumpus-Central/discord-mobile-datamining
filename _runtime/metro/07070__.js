// _runtime/metro/07070__.js
import ComposedGestureName from "../07032_ComposedGestureName.js";
import resolveInternalConfigProps from "../07041_resolveInternalConfigProps.js";
import _mod7058 from "07058__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7058.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
