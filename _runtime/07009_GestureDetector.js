// === Module 7009: GestureDetector ===

// Module 7009 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7010 from "module_7010" /* 7010 */;
import _mod7012 from "module_7012" /* 7012 */;
import _mod7013 from "module_7013" /* 7013 */;
import _mod7016 from "module_7016" /* 7016 */;
import NativeDetector from "NativeDetector" /* 7051 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7010.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7012.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7013.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7016.GestureDetector, {});
  const obj3 = {};
}