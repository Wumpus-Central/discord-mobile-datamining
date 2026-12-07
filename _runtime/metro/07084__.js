// === Module 7084: ? ===

// Module 7084
import ComposedGestureName from "ComposedGestureName" /* 7029 */;
import _mod7083 from "module_7083" /* 7083 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7083.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}