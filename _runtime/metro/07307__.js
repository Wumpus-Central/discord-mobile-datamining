// === Module 7307: ? ===

// Module 7307
import ComposedGestureName from "ComposedGestureName" /* 7251 */;
import _mod7305 from "module_7305" /* 7305 */;

require = arg1;
const dependencyMap = arg6;

export function useSimultaneousGestures() {
  items = [...arguments];
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return _mod7305.useComposedGesture.apply(items1);
}