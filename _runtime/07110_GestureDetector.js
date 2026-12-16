// _runtime/07110_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7111 from "metro/07111__.js";
import _mod7113 from "metro/07113__.js";
import _mod7114 from "metro/07114__.js";
import _mod7117 from "metro/07117__.js";
import NativeDetector from "07152_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7111.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7113.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7114.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7117.GestureDetector, {});
  const obj3 = {};
}
