// === Module 7307: ? ===

// Module 7307
import ComposedGestureName from "ComposedGestureName" /* 7252 */;
import _mod7306 from "module_7306" /* 7306 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7306.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}