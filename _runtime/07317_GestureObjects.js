// === Module 7317: GestureObjects ===

// Module 7317 (GestureObjects)
import _mod7206 from "module_7206" /* 7206 */;
import _mod7229 from "module_7229" /* 7229 */;
import _mod7318 from "module_7318" /* 7318 */;
import _mod7319 from "module_7319" /* 7319 */;
import _mod7320 from "module_7320" /* 7320 */;
import _mod7321 from "module_7321" /* 7321 */;
import _mod7322 from "module_7322" /* 7322 */;
import _mod7323 from "module_7323" /* 7323 */;
import _mod7324 from "module_7324" /* 7324 */;
import _mod7325 from "module_7325" /* 7325 */;
import _mod7326 from "module_7326" /* 7326 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7318.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7319.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7320.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7321.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7322.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7323.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7324.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7325.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7326.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7229.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7206.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7206.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7206.ExclusiveGesture(...items);
  }
};