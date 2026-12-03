// === Module 7043: ? ===

// Module 7043
import ComposedGestureName from "ComposedGestureName" /* 6988 */;
import _mod7042 from "module_7042" /* 7042 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7042.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}