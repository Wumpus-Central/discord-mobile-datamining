// === Module 7308: ? ===

// Module 7308
import ComposedGestureName from "ComposedGestureName" /* 7252 */;
import _mod7306 from "module_7306" /* 7306 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7306.useComposedGesture.apply(items1);
}