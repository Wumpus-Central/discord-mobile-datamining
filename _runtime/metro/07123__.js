// _runtime/metro/07123__.js
import ComposedGestureName from "../07085_ComposedGestureName.js";
import resolveInternalConfigProps from "../07094_resolveInternalConfigProps.js";
import _mod7111 from "07111__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7111.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
