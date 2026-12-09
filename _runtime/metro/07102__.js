// _runtime/metro/07102__.js
import ComposedGestureName from "../07046_ComposedGestureName.js";
import _mod7100 from "07100__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7100.useComposedGesture.apply(items1);
}
