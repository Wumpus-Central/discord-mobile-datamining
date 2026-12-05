// _runtime/07096_GestureObjects.js
import _mod6985 from "metro/06985__.js";
import _mod7008 from "metro/07008__.js";
import _mod7097 from "metro/07097__.js";
import _mod7098 from "metro/07098__.js";
import _mod7099 from "metro/07099__.js";
import _mod7100 from "metro/07100__.js";
import _mod7101 from "metro/07101__.js";
import _mod7102 from "metro/07102__.js";
import _mod7103 from "metro/07103__.js";
import _mod7104 from "metro/07104__.js";
import _mod7105 from "metro/07105__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7097.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7098.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7099.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7100.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7101.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7102.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7103.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7104.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7105.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7008.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod6985.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod6985.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod6985.ExclusiveGesture(...items);
  },
};
