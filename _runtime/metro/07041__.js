// === Module 7041: ? ===

// Module 7041
import ComposedGestureName from "ComposedGestureName" /* 6985 */;
import _mod7039 from "module_7039" /* 7039 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7039.useComposedGesture.apply(items1);
}