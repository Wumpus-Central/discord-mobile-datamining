// _runtime/07206_GestureDetector.js
import jsxProd from "react/00021_jsxProd.js";
import _mod7207 from "metro/07207__.js";
import _mod7209 from "metro/07209__.js";
import _mod7210 from "metro/07210__.js";
import _mod7213 from "metro/07213__.js";
import NativeDetector from "07248_NativeDetector.js";

const jsx = jsxProd.jsx;

export function GestureDetector(gesture) {
  _mod7207.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof _mod7209.ComposedGesture)) {
    if (!(gesture.gesture instanceof _mod7210.BaseGesture)) {
      const obj2 = {};
      const merged = Object.assign(gesture);
      let tmp8 = jsx(NativeDetector.NativeDetector, {});
    }
    return tmp8;
  }
  const merged1 = Object.assign(gesture);
  tmp8 = jsx(_mod7213.GestureDetector, {});
  const obj3 = {};
}
