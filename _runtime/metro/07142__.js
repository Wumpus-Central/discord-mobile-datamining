// _runtime/metro/07142__.js
import ComposedGestureName from "../07086_ComposedGestureName.js";
import _mod7140 from "07140__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7140.useComposedGesture.apply(items1);
}
