// _runtime/metro/07287__.js
import ComposedGestureName from "../07249_ComposedGestureName.js";
import resolveInternalConfigProps from "../07258_resolveInternalConfigProps.js";
import _mod7275 from "07275__.js";

require = arg1;
const dependencyMap = arg6;
let closure_2 = {};

export function useNativeGesture() {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const clonedAndRemappedConfig = resolveInternalConfigProps.useClonedAndRemappedConfig(tmp);
  return _mod7275.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
