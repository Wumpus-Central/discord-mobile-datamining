// _runtime/07135_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7136 from "metro/07136__.js";
import _mod7138 from "metro/07138__.js";
import _mod7139 from "metro/07139__.js";
import _mod7142 from "metro/07142__.js";
import NativeDetector from "07177_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7136.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7138.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7139.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7142.GestureDetector, {});
  const obj3 = {};
}
