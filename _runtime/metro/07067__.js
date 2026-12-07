// _runtime/metro/07067__.js
import ComposedGestureName from "../07029_ComposedGestureName.js";
import resolveInternalConfigProps from "../07038_resolveInternalConfigProps.js";
import _mod7055 from "07055__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7055.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
