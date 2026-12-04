// === Module 7110: ? ===

// Module 7110
import ComposedGestureName from "ComposedGestureName" /* 7055 */;
import _mod7109 from "module_7109" /* 7109 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7109.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}