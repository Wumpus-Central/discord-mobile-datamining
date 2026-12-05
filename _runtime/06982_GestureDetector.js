// _runtime/06982_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod6983 from "metro/06983__.js";
import _mod6985 from "metro/06985__.js";
import _mod6986 from "metro/06986__.js";
import _mod6989 from "metro/06989__.js";
import NativeDetector from "07024_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6983.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6985.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6986.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6989.GestureDetector, {});
  const obj3 = {};
}
