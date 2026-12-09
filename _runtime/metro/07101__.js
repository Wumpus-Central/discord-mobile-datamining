// === Module 7101: ? ===

// Module 7101
import ComposedGestureName from "ComposedGestureName" /* 7046 */;
import _mod7100 from "module_7100" /* 7100 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7100.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}