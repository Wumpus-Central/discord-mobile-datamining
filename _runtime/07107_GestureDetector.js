// _runtime/07107_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7108 from "metro/07108__.js";
import _mod7110 from "metro/07110__.js";
import _mod7111 from "metro/07111__.js";
import _mod7114 from "metro/07114__.js";
import NativeDetector from "07149_NativeDetector.js";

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
