// _runtime/metro/07087__.js
import ComposedGestureName from "../07055_ComposedGestureName.js";
import resolveInternalConfigProps from "../07064_resolveInternalConfigProps.js";
import _mod7081 from "07081__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useFlingGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7081.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}
