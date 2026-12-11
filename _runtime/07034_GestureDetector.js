// _runtime/07034_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7035 from "metro/07035__.js";
import _mod7037 from "metro/07037__.js";
import _mod7038 from "metro/07038__.js";
import _mod7041 from "metro/07041__.js";
import NativeDetector from "07076_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7035.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7037.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7038.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7041.GestureDetector, {});
  const obj3 = {};
}
