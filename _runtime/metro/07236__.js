// === Module 7236: ? ===

// Module 7236
import ComposedGestureName from "ComposedGestureName" /* 7181 */;
import _mod7235 from "module_7235" /* 7235 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7235.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}