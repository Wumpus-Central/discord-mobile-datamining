// _runtime/07125_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7126 from "metro/07126__.js";
import _mod7128 from "metro/07128__.js";
import _mod7129 from "metro/07129__.js";
import _mod7132 from "metro/07132__.js";
import NativeDetector from "07167_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7126.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7128.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7129.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7132.GestureDetector, {});
  const obj3 = {};
}
