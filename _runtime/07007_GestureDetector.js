// === Module 7007: GestureDetector ===

// Module 7007 (GestureDetector)
import jsxProd from "jsxProd" /* 21 */;
import _mod7008 from "module_7008" /* 7008 */;
import _mod7010 from "module_7010" /* 7010 */;
import _mod7011 from "module_7011" /* 7011 */;
import _mod7014 from "module_7014" /* 7014 */;
import NativeDetector from "NativeDetector" /* 7049 */;

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7008.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7010.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7011.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7014.GestureDetector, {});
  const obj3 = {};
}