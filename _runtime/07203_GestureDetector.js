// === Module 7203: GestureDetector ===

// Module 7203 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7204 from "module_7204" /* 7204 */;
import _mod7206 from "module_7206" /* 7206 */;
import _mod7207 from "module_7207" /* 7207 */;
import _mod7210 from "module_7210" /* 7210 */;
import NativeDetector from "NativeDetector" /* 7245 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7204.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7206.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7207.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7210.GestureDetector, {});
  const obj3 = {};
}