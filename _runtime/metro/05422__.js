// _runtime/metro/05422__.js
import ComposedGestureName from "../05366_ComposedGestureName.js";
import _mod5420 from "05420__.js";

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod5420.useComposedGesture.apply(items1);
}
