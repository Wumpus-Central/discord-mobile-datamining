// === Module 7305: ? ===

// Module 7305
import ComposedGestureName from "ComposedGestureName" /* 7249 */;
import _mod7303 from "module_7303" /* 7303 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7303.useComposedGesture.apply(items1);
}