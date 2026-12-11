// _runtime/metro/07136__.js
import ComposedGestureName from "../07080_ComposedGestureName.js";
import _mod7134 from "07134__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7134.useComposedGesture.apply(items1);
}
