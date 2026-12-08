// === Module 7087: ? ===

// Module 7087
import ComposedGestureName from "ComposedGestureName" /* 7032 */;
import _mod7086 from "module_7086" /* 7086 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7086.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}