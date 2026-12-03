// _runtime/06939_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod6940 from "metro/06940__.js";
import _mod6942 from "metro/06942__.js";
import _mod6943 from "metro/06943__.js";
import _mod6946 from "metro/06946__.js";
import NativeDetector from "06981_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6940.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6942.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6943.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6946.GestureDetector, {});
  const obj3 = {};
}
