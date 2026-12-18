// _runtime/07249_GestureObjects.js
import _mod7138 from "metro/07138__.js";
import _mod7161 from "metro/07161__.js";
import _mod7250 from "metro/07250__.js";
import _mod7251 from "metro/07251__.js";
import _mod7252 from "metro/07252__.js";
import _mod7253 from "metro/07253__.js";
import _mod7254 from "metro/07254__.js";
import _mod7255 from "metro/07255__.js";
import _mod7256 from "metro/07256__.js";
import _mod7257 from "metro/07257__.js";
import _mod7258 from "metro/07258__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7250.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7251.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7252.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7253.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7254.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7255.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7256.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7257.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7258.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7161.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7138.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7138.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7138.ExclusiveGesture(...items);
  },
};
