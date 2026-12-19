// === Module 7208: ? ===

// Module 7208
import ComposedGestureName from "ComposedGestureName" /* 7153 */;
import _mod7207 from "module_7207" /* 7207 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7207.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}