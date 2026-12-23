// === Module 7306: ? ===

// Module 7306
import ComposedGestureName from "ComposedGestureName" /* 7251 */;
import _mod7305 from "module_7305" /* 7305 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7305.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}