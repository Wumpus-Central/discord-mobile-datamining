// _runtime/metro/07206__.js
import ComposedGestureName from "../07150_ComposedGestureName.js";
import _mod7204 from "07204__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7204.useComposedGesture.apply(items1);
}
