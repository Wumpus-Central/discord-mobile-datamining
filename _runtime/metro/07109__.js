// _runtime/metro/07109__.js
import ComposedGestureName from "../07053_ComposedGestureName.js";
import _mod7107 from "07107__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7107.useComposedGesture.apply(items1);
}
