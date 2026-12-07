// _runtime/metro/07085__.js
import ComposedGestureName from "../07029_ComposedGestureName.js";
import _mod7083 from "07083__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7083.useComposedGesture.apply(items1);
}
