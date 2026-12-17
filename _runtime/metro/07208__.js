// _runtime/metro/07208__.js
import ComposedGestureName from "../07171_ComposedGestureName.js";
import resolveInternalConfigProps from "../07180_resolveInternalConfigProps.js";
import _mod7197 from "07197__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useManualGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7197.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
