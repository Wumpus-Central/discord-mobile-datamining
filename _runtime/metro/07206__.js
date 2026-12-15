// === Module 7206: ? ===

// Module 7206
import ComposedGestureName from "ComposedGestureName" /* 7150 */;
import _mod7204 from "module_7204" /* 7204 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7204.useComposedGesture.apply(items1);
}