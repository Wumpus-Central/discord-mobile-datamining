// === Module 7125: GestureDetector ===

// Module 7125 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7126 from "module_7126" /* 7126 */;
import _mod7128 from "module_7128" /* 7128 */;
import _mod7129 from "module_7129" /* 7129 */;
import _mod7132 from "module_7132" /* 7132 */;
import NativeDetector from "NativeDetector" /* 7167 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7126.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7128.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7129.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7132.GestureDetector, {});
  const obj3 = {};
}