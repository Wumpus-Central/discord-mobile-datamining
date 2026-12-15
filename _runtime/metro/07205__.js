// === Module 7205: ? ===

// Module 7205
import ComposedGestureName from "ComposedGestureName" /* 7150 */;
import _mod7204 from "module_7204" /* 7204 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7204.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}