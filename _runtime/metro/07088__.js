// _runtime/metro/07088__.js
import ComposedGestureName from "../07032_ComposedGestureName.js";
import _mod7086 from "07086__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7086.useComposedGesture.apply(items1);
}
