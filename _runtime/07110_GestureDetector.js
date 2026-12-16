// === Module 7110: GestureDetector ===

// Module 7110 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7111 from "module_7111" /* 7111 */;
import _mod7113 from "module_7113" /* 7113 */;
import _mod7114 from "module_7114" /* 7114 */;
import _mod7117 from "module_7117" /* 7117 */;
import NativeDetector from "NativeDetector" /* 7152 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7111.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7113.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7114.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7117.GestureDetector, {});
  const obj3 = {};
}