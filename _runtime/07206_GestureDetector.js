// === Module 7206: GestureDetector ===

// Module 7206 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7207 from "module_7207" /* 7207 */;
import _mod7209 from "module_7209" /* 7209 */;
import _mod7210 from "module_7210" /* 7210 */;
import _mod7213 from "module_7213" /* 7213 */;
import NativeDetector from "NativeDetector" /* 7248 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7207.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7209.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7210.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7213.GestureDetector, {});
  const obj3 = {};
}