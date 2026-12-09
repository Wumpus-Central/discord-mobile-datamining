// _runtime/07000_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7001 from "metro/07001__.js";
import _mod7003 from "metro/07003__.js";
import _mod7004 from "metro/07004__.js";
import _mod7007 from "metro/07007__.js";
import NativeDetector from "07042_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7001.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7003.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7004.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7007.GestureDetector, {});
  const obj3 = {};
}
