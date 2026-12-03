// === Module 6942: GestureDetector ===

// Module 6942 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod6943 from "module_6943" /* 6943 */;
import _mod6945 from "module_6945" /* 6945 */;
import _mod6946 from "module_6946" /* 6946 */;
import _mod6949 from "module_6949" /* 6949 */;
import NativeDetector from "NativeDetector" /* 6984 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6943.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6945.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6946.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6949.GestureDetector, {});
  const obj3 = {};
}