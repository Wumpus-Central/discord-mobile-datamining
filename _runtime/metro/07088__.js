// === Module 7088: ? ===

// Module 7088
import ComposedGestureName from "ComposedGestureName" /* 7032 */;
import _mod7086 from "module_7086" /* 7086 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7086.useComposedGesture.apply(items1);
}