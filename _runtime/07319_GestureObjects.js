// _runtime/07319_GestureObjects.js
import _mod7208 from "metro/07208__.js";
import _mod7231 from "metro/07231__.js";
import _mod7320 from "metro/07320__.js";
import _mod7321 from "metro/07321__.js";
import _mod7322 from "metro/07322__.js";
import _mod7323 from "metro/07323__.js";
import _mod7324 from "metro/07324__.js";
import _mod7325 from "metro/07325__.js";
import _mod7326 from "metro/07326__.js";
import _mod7327 from "metro/07327__.js";
import _mod7328 from "metro/07328__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7320.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7321.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7322.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7323.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7324.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7325.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7326.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7327.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7328.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7231.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7208.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7208.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7208.ExclusiveGesture(...items);
  },
};
