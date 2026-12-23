// === Module 7205: GestureDetector ===

// Module 7205 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7206 from "module_7206" /* 7206 */;
import _mod7208 from "module_7208" /* 7208 */;
import _mod7209 from "module_7209" /* 7209 */;
import _mod7212 from "module_7212" /* 7212 */;
import NativeDetector from "NativeDetector" /* 7247 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7206.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7208.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7209.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7212.GestureDetector, {});
  const obj3 = {};
}