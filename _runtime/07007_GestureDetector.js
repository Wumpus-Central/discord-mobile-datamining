// _runtime/07007_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7008 from "metro/07008__.js";
import _mod7010 from "metro/07010__.js";
import _mod7011 from "metro/07011__.js";
import _mod7014 from "metro/07014__.js";
import NativeDetector from "07049_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7008.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7010.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7011.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7014.GestureDetector, {});
  const obj3 = {};
}
