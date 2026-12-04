// _runtime/07009_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7010 from "metro/07010__.js";
import _mod7012 from "metro/07012__.js";
import _mod7013 from "metro/07013__.js";
import _mod7016 from "metro/07016__.js";
import NativeDetector from "07051_NativeDetector.js";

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
