// _runtime/metro/07065__.js
import ComposedGestureName from "../07028_ComposedGestureName.js";
import resolveInternalConfigProps from "../07037_resolveInternalConfigProps.js";
import _mod7054 from "07054__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7054.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
