// === Module 7304: ? ===

// Module 7304
import ComposedGestureName from "ComposedGestureName" /* 7249 */;
import _mod7303 from "module_7303" /* 7303 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7303.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}