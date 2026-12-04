// _runtime/metro/07111__.js
import ComposedGestureName from "../07055_ComposedGestureName.js";
import _mod7109 from "07109__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7109.useComposedGesture.apply(items1);
}
