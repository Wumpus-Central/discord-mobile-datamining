// === Module 7114: GestureObjects ===

// Module 7114 (GestureObjects)
import _mod7003 from "module_7003" /* 7003 */;
import _mod7026 from "module_7026" /* 7026 */;
import _mod7115 from "module_7115" /* 7115 */;
import _mod7116 from "module_7116" /* 7116 */;
import _mod7117 from "module_7117" /* 7117 */;
import _mod7118 from "module_7118" /* 7118 */;
import _mod7119 from "module_7119" /* 7119 */;
import _mod7120 from "module_7120" /* 7120 */;
import _mod7121 from "module_7121" /* 7121 */;
import _mod7122 from "module_7122" /* 7122 */;
import _mod7123 from "module_7123" /* 7123 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7115.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7116.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7117.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7118.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7119.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7120.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7121.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7122.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7123.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7026.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7003.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7003.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7003.ExclusiveGesture(...items);
  }
};