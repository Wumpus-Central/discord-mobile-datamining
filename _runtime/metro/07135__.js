// === Module 7135: ? ===

// Module 7135
import ComposedGestureName from "ComposedGestureName" /* 7080 */;
import _mod7134 from "module_7134" /* 7134 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7134.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}