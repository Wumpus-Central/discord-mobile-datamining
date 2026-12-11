// === Module 7140: ? ===

// Module 7140
import ComposedGestureName from "ComposedGestureName" /* 7085 */;
import _mod7139 from "module_7139" /* 7139 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7139.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}