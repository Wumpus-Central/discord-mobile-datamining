// === Module 7320: GestureObjects ===

// Module 7320 (GestureObjects)
import _mod7209 from "module_7209" /* 7209 */;
import _mod7232 from "module_7232" /* 7232 */;
import _mod7321 from "module_7321" /* 7321 */;
import _mod7322 from "module_7322" /* 7322 */;
import _mod7323 from "module_7323" /* 7323 */;
import _mod7324 from "module_7324" /* 7324 */;
import _mod7325 from "module_7325" /* 7325 */;
import _mod7326 from "module_7326" /* 7326 */;
import _mod7327 from "module_7327" /* 7327 */;
import _mod7328 from "module_7328" /* 7328 */;
import _mod7329 from "module_7329" /* 7329 */;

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
  }
};