// _runtime/metro/05403__.js
import ComposedGestureName from "../05366_ComposedGestureName.js";
import resolveInternalConfigProps from "../05375_resolveInternalConfigProps.js";
import _mod5392 from "05392__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod5392.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
