// _runtime/metro/07141__.js
import ComposedGestureName from "../07085_ComposedGestureName.js";
import _mod7139 from "07139__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7139.useComposedGesture.apply(items1);
}
