// === Module 7111: ? ===

// Module 7111
import ComposedGestureName from "ComposedGestureName" /* 7055 */;
import _mod7109 from "module_7109" /* 7109 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7109.useComposedGesture.apply(items1);
}