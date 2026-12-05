// === Module 6982: GestureDetector ===

// Module 6982 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod6983 from "module_6983" /* 6983 */;
import _mod6985 from "module_6985" /* 6985 */;
import _mod6986 from "module_6986" /* 6986 */;
import _mod6989 from "module_6989" /* 6989 */;
import NativeDetector from "NativeDetector" /* 7024 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6983.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6985.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6986.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6989.GestureDetector, {});
  const obj3 = {};
}