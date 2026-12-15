// _runtime/metro/07182__.js
import ComposedGestureName from "../07150_ComposedGestureName.js";
import resolveInternalConfigProps from "../07159_resolveInternalConfigProps.js";
import _mod7176 from "07176__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useFlingGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7176.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}
