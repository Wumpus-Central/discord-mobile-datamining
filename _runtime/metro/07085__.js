// === Module 7085: ? ===

// Module 7085
import ComposedGestureName from "ComposedGestureName" /* 7029 */;
import _mod7083 from "module_7083" /* 7083 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7083.useComposedGesture.apply(items1);
}