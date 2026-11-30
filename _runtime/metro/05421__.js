// === Module 5421: ? ===

// Module 5421
import ComposedGestureName from "ComposedGestureName" /* 5366 */;
import _mod5420 from "module_5420" /* 5420 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod5420.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}