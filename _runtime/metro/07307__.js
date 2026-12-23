// _runtime/metro/07307__.js
import ComposedGestureName from "../07251_ComposedGestureName.js";
import _mod7305 from "07305__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7305.useComposedGesture.apply(items1);
}
