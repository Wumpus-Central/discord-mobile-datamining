// === Module 6986: GestureDetector ===

// Module 6986 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod6987 from "module_6987" /* 6987 */;
import _mod6989 from "module_6989" /* 6989 */;
import _mod6990 from "module_6990" /* 6990 */;
import _mod6993 from "module_6993" /* 6993 */;
import NativeDetector from "NativeDetector" /* 7028 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6987.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6989.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6990.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6993.GestureDetector, {});
  const obj3 = {};
}