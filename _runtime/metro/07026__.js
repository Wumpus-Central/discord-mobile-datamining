// _runtime/metro/07026__.js
import ComposedGestureName from "../06988_ComposedGestureName.js";
import resolveInternalConfigProps from "../06997_resolveInternalConfigProps.js";
import _mod7014 from "07014__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7014.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
