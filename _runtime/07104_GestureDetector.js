// _runtime/07104_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7105 from "metro/07105__.js";
import _mod7107 from "metro/07107__.js";
import _mod7108 from "metro/07108__.js";
import _mod7111 from "metro/07111__.js";
import NativeDetector from "07146_NativeDetector.js";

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
