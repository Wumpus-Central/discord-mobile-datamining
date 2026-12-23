// _runtime/07205_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7206 from "metro/07206__.js";
import _mod7208 from "metro/07208__.js";
import _mod7209 from "metro/07209__.js";
import _mod7212 from "metro/07212__.js";
import NativeDetector from "07247_NativeDetector.js";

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
