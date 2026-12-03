// _runtime/metro/07041__.js
import ComposedGestureName from "../06985_ComposedGestureName.js";
import _mod7039 from "07039__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7039.useComposedGesture.apply(items1);
}
