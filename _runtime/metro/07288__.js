// _runtime/metro/07288__.js
import ComposedGestureName from "../07251_ComposedGestureName.js";
import resolveInternalConfigProps from "../07260_resolveInternalConfigProps.js";
import _mod7277 from "07277__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7277.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
