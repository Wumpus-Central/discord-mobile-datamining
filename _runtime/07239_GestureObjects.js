// === Module 7239: GestureObjects ===

// Module 7239 (GestureObjects)
import _mod7128 from "module_7128" /* 7128 */;
import _mod7151 from "module_7151" /* 7151 */;
import _mod7240 from "module_7240" /* 7240 */;
import _mod7241 from "module_7241" /* 7241 */;
import _mod7242 from "module_7242" /* 7242 */;
import _mod7243 from "module_7243" /* 7243 */;
import _mod7244 from "module_7244" /* 7244 */;
import _mod7245 from "module_7245" /* 7245 */;
import _mod7246 from "module_7246" /* 7246 */;
import _mod7247 from "module_7247" /* 7247 */;
import _mod7248 from "module_7248" /* 7248 */;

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
  }
};