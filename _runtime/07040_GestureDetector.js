// _runtime/07040_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7041 from "metro/07041__.js";
import _mod7043 from "metro/07043__.js";
import _mod7044 from "metro/07044__.js";
import _mod7047 from "metro/07047__.js";
import NativeDetector from "07082_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7041.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7043.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7044.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7047.GestureDetector, {});
  const obj3 = {};
}
