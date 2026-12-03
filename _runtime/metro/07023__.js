// _runtime/metro/07023__.js
import ComposedGestureName from "../06985_ComposedGestureName.js";
import resolveInternalConfigProps from "../06994_resolveInternalConfigProps.js";
import _mod7011 from "07011__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7011.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
