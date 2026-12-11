// === Module 7141: ? ===

// Module 7141
import ComposedGestureName from "ComposedGestureName" /* 7085 */;
import _mod7139 from "module_7139" /* 7139 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7139.useComposedGesture.apply(items1);
}