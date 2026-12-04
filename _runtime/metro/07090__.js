// _runtime/metro/07090__.js
import ComposedGestureName from "../07053_ComposedGestureName.js";
import resolveInternalConfigProps from "../07062_resolveInternalConfigProps.js";
import _mod7079 from "07079__.js";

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
