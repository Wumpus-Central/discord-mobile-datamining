// _runtime/07148_GestureObjects.js
import _mod7037 from "metro/07037__.js";
import _mod7060 from "metro/07060__.js";
import _mod7149 from "metro/07149__.js";
import _mod7150 from "metro/07150__.js";
import _mod7151 from "metro/07151__.js";
import _mod7152 from "metro/07152__.js";
import _mod7153 from "metro/07153__.js";
import _mod7154 from "metro/07154__.js";
import _mod7155 from "metro/07155__.js";
import _mod7156 from "metro/07156__.js";
import _mod7157 from "metro/07157__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7149.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7150.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7151.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7152.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7153.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7154.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7155.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7156.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7157.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7060.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7037.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7037.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7037.ExclusiveGesture(...items);
  },
};
