// _runtime/metro/07305__.js
import ComposedGestureName from "../07249_ComposedGestureName.js";
import _mod7303 from "07303__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7303.useComposedGesture.apply(items1);
}
