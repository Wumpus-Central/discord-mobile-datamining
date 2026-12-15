// _runtime/07218_GestureObjects.js
import _mod7107 from "metro/07107__.js";
import _mod7130 from "metro/07130__.js";
import _mod7219 from "metro/07219__.js";
import _mod7220 from "metro/07220__.js";
import _mod7221 from "metro/07221__.js";
import _mod7222 from "metro/07222__.js";
import _mod7223 from "metro/07223__.js";
import _mod7224 from "metro/07224__.js";
import _mod7225 from "metro/07225__.js";
import _mod7226 from "metro/07226__.js";
import _mod7227 from "metro/07227__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7219.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7220.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7221.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7222.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7223.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7224.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7225.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7226.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7227.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7130.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7107.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7107.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7107.ExclusiveGesture(...items);
  },
};
