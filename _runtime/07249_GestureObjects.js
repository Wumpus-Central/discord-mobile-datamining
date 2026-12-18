// === Module 7249: GestureObjects ===

// Module 7249 (GestureObjects)
import _mod7138 from "module_7138" /* 7138 */;
import _mod7161 from "module_7161" /* 7161 */;
import _mod7250 from "module_7250" /* 7250 */;
import _mod7251 from "module_7251" /* 7251 */;
import _mod7252 from "module_7252" /* 7252 */;
import _mod7253 from "module_7253" /* 7253 */;
import _mod7254 from "module_7254" /* 7254 */;
import _mod7255 from "module_7255" /* 7255 */;
import _mod7256 from "module_7256" /* 7256 */;
import _mod7257 from "module_7257" /* 7257 */;
import _mod7258 from "module_7258" /* 7258 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7250.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7251.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7252.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7253.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7254.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7255.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7256.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7257.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7258.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7161.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7138.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7138.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7138.ExclusiveGesture(...items);
  }
};