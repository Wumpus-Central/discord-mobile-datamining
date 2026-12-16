// _runtime/metro/07194__.js
import ComposedGestureName from "../07156_ComposedGestureName.js";
import resolveInternalConfigProps from "../07165_resolveInternalConfigProps.js";
import _mod7182 from "07182__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7182.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
