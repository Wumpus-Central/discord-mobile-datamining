// _runtime/07100_GestureObjects.js
import _mod6989 from "metro/06989__.js";
import _mod7012 from "metro/07012__.js";
import _mod7101 from "metro/07101__.js";
import _mod7102 from "metro/07102__.js";
import _mod7103 from "metro/07103__.js";
import _mod7104 from "metro/07104__.js";
import _mod7105 from "metro/07105__.js";
import _mod7106 from "metro/07106__.js";
import _mod7107 from "metro/07107__.js";
import _mod7108 from "metro/07108__.js";
import _mod7109 from "metro/07109__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7101.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7102.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7103.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7104.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7105.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7106.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7107.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7108.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7109.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7012.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod6989.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod6989.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod6989.ExclusiveGesture(...items);
  },
};
