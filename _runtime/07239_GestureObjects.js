// _runtime/07239_GestureObjects.js
import _mod7128 from "metro/07128__.js";
import _mod7151 from "metro/07151__.js";
import _mod7240 from "metro/07240__.js";
import _mod7241 from "metro/07241__.js";
import _mod7242 from "metro/07242__.js";
import _mod7243 from "metro/07243__.js";
import _mod7244 from "metro/07244__.js";
import _mod7245 from "metro/07245__.js";
import _mod7246 from "metro/07246__.js";
import _mod7247 from "metro/07247__.js";
import _mod7248 from "metro/07248__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7240.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7241.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7242.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7243.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7244.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7245.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7246.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7247.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7248.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7151.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7128.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7128.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7128.ExclusiveGesture(...items);
  },
};
