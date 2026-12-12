// === Module 7040: GestureDetector ===

// Module 7040 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7041 from "module_7041" /* 7041 */;
import _mod7043 from "module_7043" /* 7043 */;
import _mod7044 from "module_7044" /* 7044 */;
import _mod7047 from "module_7047" /* 7047 */;
import NativeDetector from "NativeDetector" /* 7082 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7041.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7043.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7044.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7047.GestureDetector, {});
  const obj3 = {};
}