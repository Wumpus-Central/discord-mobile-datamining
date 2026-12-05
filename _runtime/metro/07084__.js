// === Module 7084: ? ===

// Module 7084
import ComposedGestureName from "ComposedGestureName" /* 7028 */;
import _mod7082 from "module_7082" /* 7082 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7082.useComposedGesture.apply(items1);
}