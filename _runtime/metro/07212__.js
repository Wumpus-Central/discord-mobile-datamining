// _runtime/metro/07212__.js
import ComposedGestureName from "../07156_ComposedGestureName.js";
import _mod7210 from "07210__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7210.useComposedGesture.apply(items1);
}
