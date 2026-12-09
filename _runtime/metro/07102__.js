// === Module 7102: ? ===

// Module 7102
import ComposedGestureName from "ComposedGestureName" /* 7046 */;
import _mod7100 from "module_7100" /* 7100 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7100.useComposedGesture.apply(items1);
}