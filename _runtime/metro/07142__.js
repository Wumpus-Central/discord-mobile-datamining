// === Module 7142: ? ===

// Module 7142
import ComposedGestureName from "ComposedGestureName" /* 7086 */;
import _mod7140 from "module_7140" /* 7140 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7140.useComposedGesture.apply(items1);
}