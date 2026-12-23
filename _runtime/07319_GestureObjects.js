// === Module 7319: GestureObjects ===

// Module 7319 (GestureObjects)
import _mod7208 from "module_7208" /* 7208 */;
import _mod7231 from "module_7231" /* 7231 */;
import _mod7320 from "module_7320" /* 7320 */;
import _mod7321 from "module_7321" /* 7321 */;
import _mod7322 from "module_7322" /* 7322 */;
import _mod7323 from "module_7323" /* 7323 */;
import _mod7324 from "module_7324" /* 7324 */;
import _mod7325 from "module_7325" /* 7325 */;
import _mod7326 from "module_7326" /* 7326 */;
import _mod7327 from "module_7327" /* 7327 */;
import _mod7328 from "module_7328" /* 7328 */;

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
  }
};