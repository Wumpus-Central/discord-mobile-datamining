// === Module 7096: GestureObjects ===

// Module 7096 (GestureObjects)
import _mod6985 from "module_6985" /* 6985 */;
import _mod7008 from "module_7008" /* 7008 */;
import _mod7097 from "module_7097" /* 7097 */;
import _mod7098 from "module_7098" /* 7098 */;
import _mod7099 from "module_7099" /* 7099 */;
import _mod7100 from "module_7100" /* 7100 */;
import _mod7101 from "module_7101" /* 7101 */;
import _mod7102 from "module_7102" /* 7102 */;
import _mod7103 from "module_7103" /* 7103 */;
import _mod7104 from "module_7104" /* 7104 */;
import _mod7105 from "module_7105" /* 7105 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7097.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7098.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7099.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7100.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7101.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7102.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7103.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7104.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7105.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7008.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod6985.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod6985.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod6985.ExclusiveGesture(...items);
  }
};