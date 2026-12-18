// _runtime/metro/07237__.js
import ComposedGestureName from "../07181_ComposedGestureName.js";
import _mod7235 from "07235__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7235.useComposedGesture.apply(items1);
}
