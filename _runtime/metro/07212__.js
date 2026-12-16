// === Module 7212: ? ===

// Module 7212
import ComposedGestureName from "ComposedGestureName" /* 7156 */;
import _mod7210 from "module_7210" /* 7210 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7210.useComposedGesture.apply(items1);
}