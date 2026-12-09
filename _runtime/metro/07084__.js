// _runtime/metro/07084__.js
import ComposedGestureName from "../07046_ComposedGestureName.js";
import resolveInternalConfigProps from "../07055_resolveInternalConfigProps.js";
import _mod7072 from "07072__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7072.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
