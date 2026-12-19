// _runtime/07221_GestureObjects.js
import _mod7110 from "metro/07110__.js";
import _mod7133 from "metro/07133__.js";
import _mod7222 from "metro/07222__.js";
import _mod7223 from "metro/07223__.js";
import _mod7224 from "metro/07224__.js";
import _mod7225 from "metro/07225__.js";
import _mod7226 from "metro/07226__.js";
import _mod7227 from "metro/07227__.js";
import _mod7228 from "metro/07228__.js";
import _mod7229 from "metro/07229__.js";
import _mod7230 from "metro/07230__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7222.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7223.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7224.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7225.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7226.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7227.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7228.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7229.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7230.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7133.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7110.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7110.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7110.ExclusiveGesture(...items);
  },
};
