// _runtime/07039_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7040 from "metro/07040__.js";
import _mod7042 from "metro/07042__.js";
import _mod7043 from "metro/07043__.js";
import _mod7046 from "metro/07046__.js";
import NativeDetector from "07081_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7040.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7042.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7043.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7046.GestureDetector, {});
  const obj3 = {};
}
