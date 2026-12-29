// _runtime/metro/07289__.js
import ComposedGestureName from "../07252_ComposedGestureName.js";
import resolveInternalConfigProps from "../07261_resolveInternalConfigProps.js";
import _mod7278 from "07278__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7278.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
