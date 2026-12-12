// === Module 7141: ? ===

// Module 7141
import ComposedGestureName from "ComposedGestureName" /* 7086 */;
import _mod7140 from "module_7140" /* 7140 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7140.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}