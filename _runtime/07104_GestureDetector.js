// === Module 7104: GestureDetector ===

// Module 7104 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7105 from "module_7105" /* 7105 */;
import _mod7107 from "module_7107" /* 7107 */;
import _mod7108 from "module_7108" /* 7108 */;
import _mod7111 from "module_7111" /* 7111 */;
import NativeDetector from "NativeDetector" /* 7146 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7105.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7107.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7108.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7111.GestureDetector, {});
  const obj3 = {};
}