// === Module 7108: ? ===

// Module 7108
import ComposedGestureName from "ComposedGestureName" /* 7053 */;
import _mod7107 from "module_7107" /* 7107 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7107.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}