// === Module 7039: GestureDetector ===

// Module 7039 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7040 from "module_7040" /* 7040 */;
import _mod7042 from "module_7042" /* 7042 */;
import _mod7043 from "module_7043" /* 7043 */;
import _mod7046 from "module_7046" /* 7046 */;
import NativeDetector from "NativeDetector" /* 7081 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7040.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7042.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7043.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7046.GestureDetector, {});
  const obj3 = {};
}