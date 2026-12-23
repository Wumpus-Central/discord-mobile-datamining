// _runtime/07203_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7204 from "metro/07204__.js";
import _mod7206 from "metro/07206__.js";
import _mod7207 from "metro/07207__.js";
import _mod7210 from "metro/07210__.js";
import NativeDetector from "07245_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7204.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7206.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7207.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7210.GestureDetector, {});
  const obj3 = {};
}
