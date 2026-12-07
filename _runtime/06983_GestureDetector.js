// _runtime/06983_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod6984 from "metro/06984__.js";
import _mod6986 from "metro/06986__.js";
import _mod6987 from "metro/06987__.js";
import _mod6990 from "metro/06990__.js";
import NativeDetector from "07025_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6984.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6986.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6987.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6990.GestureDetector, {});
  const obj3 = {};
}
