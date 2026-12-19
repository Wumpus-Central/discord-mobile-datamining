// _runtime/metro/07209__.js
import ComposedGestureName from "../07153_ComposedGestureName.js";
import _mod7207 from "07207__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7207.useComposedGesture.apply(items1);
}
