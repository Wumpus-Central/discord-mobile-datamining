// === Module 7034: GestureDetector ===

// Module 7034 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7035 from "module_7035" /* 7035 */;
import _mod7037 from "module_7037" /* 7037 */;
import _mod7038 from "module_7038" /* 7038 */;
import _mod7041 from "module_7041" /* 7041 */;
import NativeDetector from "NativeDetector" /* 7076 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7035.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7037.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7038.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7041.GestureDetector, {});
  const obj3 = {};
}