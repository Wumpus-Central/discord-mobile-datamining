// _runtime/07114_GestureObjects.js
import _mod7003 from "metro/07003__.js";
import _mod7026 from "metro/07026__.js";
import _mod7115 from "metro/07115__.js";
import _mod7116 from "metro/07116__.js";
import _mod7117 from "metro/07117__.js";
import _mod7118 from "metro/07118__.js";
import _mod7119 from "metro/07119__.js";
import _mod7120 from "metro/07120__.js";
import _mod7121 from "metro/07121__.js";
import _mod7122 from "metro/07122__.js";
import _mod7123 from "metro/07123__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7115.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7116.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7117.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7118.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7119.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7120.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7121.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7122.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7123.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7026.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7003.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7003.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7003.ExclusiveGesture(...items);
  },
};
