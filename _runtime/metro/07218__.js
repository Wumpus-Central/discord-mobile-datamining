// _runtime/metro/07218__.js
import ComposedGestureName from "../07181_ComposedGestureName.js";
import resolveInternalConfigProps from "../07190_resolveInternalConfigProps.js";
import _mod7207 from "07207__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7207.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
