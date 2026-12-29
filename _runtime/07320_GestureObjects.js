// _runtime/07320_GestureObjects.js
import _mod7209 from "metro/07209__.js";
import _mod7232 from "metro/07232__.js";
import _mod7321 from "metro/07321__.js";
import _mod7322 from "metro/07322__.js";
import _mod7323 from "metro/07323__.js";
import _mod7324 from "metro/07324__.js";
import _mod7325 from "metro/07325__.js";
import _mod7326 from "metro/07326__.js";
import _mod7327 from "metro/07327__.js";
import _mod7328 from "metro/07328__.js";
import _mod7329 from "metro/07329__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7321.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7322.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7323.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7324.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7325.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7326.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7327.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7328.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7329.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7232.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7209.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7209.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7209.ExclusiveGesture(...items);
  },
};
