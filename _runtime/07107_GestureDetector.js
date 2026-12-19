// === Module 7107: GestureDetector ===

// Module 7107 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7108 from "module_7108" /* 7108 */;
import _mod7110 from "module_7110" /* 7110 */;
import _mod7111 from "module_7111" /* 7111 */;
import _mod7114 from "module_7114" /* 7114 */;
import NativeDetector from "NativeDetector" /* 7149 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7108.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7110.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7111.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7114.GestureDetector, {});
  const obj3 = {};
}