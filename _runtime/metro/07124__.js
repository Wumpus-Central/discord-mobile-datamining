// _runtime/metro/07124__.js
import ComposedGestureName from "../07086_ComposedGestureName.js";
import resolveInternalConfigProps from "../07095_resolveInternalConfigProps.js";
import _mod7112 from "07112__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7112.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
