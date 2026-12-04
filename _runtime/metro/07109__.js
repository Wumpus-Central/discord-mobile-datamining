// === Module 7109: ? ===

// Module 7109
import ComposedGestureName from "ComposedGestureName" /* 7053 */;
import _mod7107 from "module_7107" /* 7107 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7107.useComposedGesture.apply(items1);
}