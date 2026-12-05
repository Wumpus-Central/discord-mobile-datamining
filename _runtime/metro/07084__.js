// _runtime/metro/07084__.js
import ComposedGestureName from "../07028_ComposedGestureName.js";
import _mod7082 from "07082__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7082.useComposedGesture.apply(items1);
}
