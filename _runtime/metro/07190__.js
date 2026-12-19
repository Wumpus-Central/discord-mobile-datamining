// _runtime/metro/07190__.js
import ComposedGestureName from "../07153_ComposedGestureName.js";
import resolveInternalConfigProps from "../07162_resolveInternalConfigProps.js";
import _mod7179 from "07179__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7179.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
