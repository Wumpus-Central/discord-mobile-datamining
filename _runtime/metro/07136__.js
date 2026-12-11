// === Module 7136: ? ===

// Module 7136
import ComposedGestureName from "ComposedGestureName" /* 7080 */;
import _mod7134 from "module_7134" /* 7134 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7134.useComposedGesture.apply(items1);
}