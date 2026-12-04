// _runtime/07121_GestureObjects.js
import _mod7010 from "metro/07010__.js";
import _mod7033 from "metro/07033__.js";
import _mod7122 from "metro/07122__.js";
import _mod7123 from "metro/07123__.js";
import _mod7124 from "metro/07124__.js";
import _mod7125 from "metro/07125__.js";
import _mod7126 from "metro/07126__.js";
import _mod7127 from "metro/07127__.js";
import _mod7128 from "metro/07128__.js";
import _mod7129 from "metro/07129__.js";
import _mod7130 from "metro/07130__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7122.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7123.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7124.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7125.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7126.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7127.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7128.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7129.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7130.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7033.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7010.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7010.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7010.ExclusiveGesture(...items);
  },
};
