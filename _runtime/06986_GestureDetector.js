// _runtime/06986_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod6987 from "metro/06987__.js";
import _mod6989 from "metro/06989__.js";
import _mod6990 from "metro/06990__.js";
import _mod6993 from "metro/06993__.js";
import NativeDetector from "07028_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6987.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6989.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6990.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6993.GestureDetector, {});
  const obj3 = {};
}
