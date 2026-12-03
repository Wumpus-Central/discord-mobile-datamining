// _runtime/06942_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod6943 from "metro/06943__.js";
import _mod6945 from "metro/06945__.js";
import _mod6946 from "metro/06946__.js";
import _mod6949 from "metro/06949__.js";
import NativeDetector from "06984_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod6943.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod6945.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod6946.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod6949.GestureDetector, {});
  const obj3 = {};
}
