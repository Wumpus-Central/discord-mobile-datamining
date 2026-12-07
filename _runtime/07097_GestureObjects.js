// === Module 7097: GestureObjects ===

// Module 7097 (GestureObjects)
import _mod6986 from "module_6986" /* 6986 */;
import _mod7009 from "module_7009" /* 7009 */;
import _mod7098 from "module_7098" /* 7098 */;
import _mod7099 from "module_7099" /* 7099 */;
import _mod7100 from "module_7100" /* 7100 */;
import _mod7101 from "module_7101" /* 7101 */;
import _mod7102 from "module_7102" /* 7102 */;
import _mod7103 from "module_7103" /* 7103 */;
import _mod7104 from "module_7104" /* 7104 */;
import _mod7105 from "module_7105" /* 7105 */;
import _mod7106 from "module_7106" /* 7106 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7098.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7099.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7100.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7101.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7102.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7103.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7104.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7105.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7106.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7009.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod6986.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod6986.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod6986.ExclusiveGesture(...items);
  }
};