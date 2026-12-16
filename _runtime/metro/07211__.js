// === Module 7211: ? ===

// Module 7211
import ComposedGestureName from "ComposedGestureName" /* 7156 */;
import _mod7210 from "module_7210" /* 7210 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7210.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}