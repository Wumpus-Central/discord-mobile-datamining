// _runtime/07123_GestureObjects.js
import _mod7012 from "metro/07012__.js";
import _mod7035 from "metro/07035__.js";
import _mod7124 from "metro/07124__.js";
import _mod7125 from "metro/07125__.js";
import _mod7126 from "metro/07126__.js";
import _mod7127 from "metro/07127__.js";
import _mod7128 from "metro/07128__.js";
import _mod7129 from "metro/07129__.js";
import _mod7130 from "metro/07130__.js";
import _mod7131 from "metro/07131__.js";
import _mod7132 from "metro/07132__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7124.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7125.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7126.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7127.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7128.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7129.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7130.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7131.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7132.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7035.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7012.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7012.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7012.ExclusiveGesture(...items);
  },
};
