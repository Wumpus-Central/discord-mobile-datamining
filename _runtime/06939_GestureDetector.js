// === Module 6939: GestureDetector ===

// Module 6939 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod6940 from "module_6940" /* 6940 */;
import _mod6942 from "module_6942" /* 6942 */;
import _mod6943 from "module_6943" /* 6943 */;
import _mod6946 from "module_6946" /* 6946 */;
import NativeDetector from "NativeDetector" /* 6981 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6940.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6942.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6943.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6946.GestureDetector, {});
  const obj3 = {};
}