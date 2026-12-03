// _runtime/metro/07044__.js
import ComposedGestureName from "../06988_ComposedGestureName.js";
import _mod7042 from "07042__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7042.useComposedGesture.apply(items1);
}
