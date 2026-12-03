// === Module 7040: ? ===

// Module 7040
import ComposedGestureName from "ComposedGestureName" /* 6985 */;
import _mod7039 from "module_7039" /* 7039 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7039.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}