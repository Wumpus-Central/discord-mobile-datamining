// === Module 7083: ? ===

// Module 7083
import ComposedGestureName from "ComposedGestureName" /* 7028 */;
import _mod7082 from "module_7082" /* 7082 */;

require = arg1;
const dependencyMap = arg6;

export function useExclusiveGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = _mod7082.useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}