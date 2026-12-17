// === Module 7226: ? ===

// Module 7226
import ComposedGestureName from "ComposedGestureName" /* 7171 */;
import _mod7225 from "module_7225" /* 7225 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7225.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}