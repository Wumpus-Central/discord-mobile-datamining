// === Module 7209: ? ===

// Module 7209
import ComposedGestureName from "ComposedGestureName" /* 7153 */;
import _mod7207 from "module_7207" /* 7207 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7207.useComposedGesture.apply(items1);
}