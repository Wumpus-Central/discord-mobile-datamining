// === Module 7100: GestureObjects ===

// Module 7100 (GestureObjects)
import _mod6989 from "module_6989" /* 6989 */;
import _mod7012 from "module_7012" /* 7012 */;
import _mod7101 from "module_7101" /* 7101 */;
import _mod7102 from "module_7102" /* 7102 */;
import _mod7103 from "module_7103" /* 7103 */;
import _mod7104 from "module_7104" /* 7104 */;
import _mod7105 from "module_7105" /* 7105 */;
import _mod7106 from "module_7106" /* 7106 */;
import _mod7107 from "module_7107" /* 7107 */;
import _mod7108 from "module_7108" /* 7108 */;
import _mod7109 from "module_7109" /* 7109 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7101.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7102.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7103.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7104.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7105.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7106.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7107.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7108.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7109.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7012.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod6989.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod6989.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod6989.ExclusiveGesture(...items);
  }
};