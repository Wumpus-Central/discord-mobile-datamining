// _runtime/07224_GestureObjects.js
import _mod7113 from "metro/07113__.js";
import _mod7136 from "metro/07136__.js";
import _mod7225 from "metro/07225__.js";
import _mod7226 from "metro/07226__.js";
import _mod7227 from "metro/07227__.js";
import _mod7228 from "metro/07228__.js";
import _mod7229 from "metro/07229__.js";
import _mod7230 from "metro/07230__.js";
import _mod7231 from "metro/07231__.js";
import _mod7232 from "metro/07232__.js";
import _mod7233 from "metro/07233__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7225.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7226.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7227.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7228.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7229.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7230.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7231.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7232.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7233.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7136.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7113.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7113.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7113.ExclusiveGesture(...items);
  },
};
