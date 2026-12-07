// === Module 6983: GestureDetector ===

// Module 6983 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod6984 from "module_6984" /* 6984 */;
import _mod6986 from "module_6986" /* 6986 */;
import _mod6987 from "module_6987" /* 6987 */;
import _mod6990 from "module_6990" /* 6990 */;
import NativeDetector from "NativeDetector" /* 7025 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6984.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6986.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6987.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6990.GestureDetector, {});
  const obj3 = {};
}