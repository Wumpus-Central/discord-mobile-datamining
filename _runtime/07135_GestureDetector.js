// === Module 7135: GestureDetector ===

// Module 7135 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7136 from "module_7136" /* 7136 */;
import _mod7138 from "module_7138" /* 7138 */;
import _mod7139 from "module_7139" /* 7139 */;
import _mod7142 from "module_7142" /* 7142 */;
import NativeDetector from "NativeDetector" /* 7177 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7136.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7138.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7139.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7142.GestureDetector, {});
  const obj3 = {};
}