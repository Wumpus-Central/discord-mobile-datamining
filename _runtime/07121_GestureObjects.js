// === Module 7121: GestureObjects ===

// Module 7121 (GestureObjects)
import _mod7010 from "module_7010" /* 7010 */;
import _mod7033 from "module_7033" /* 7033 */;
import _mod7122 from "module_7122" /* 7122 */;
import _mod7123 from "module_7123" /* 7123 */;
import _mod7124 from "module_7124" /* 7124 */;
import _mod7125 from "module_7125" /* 7125 */;
import _mod7126 from "module_7126" /* 7126 */;
import _mod7127 from "module_7127" /* 7127 */;
import _mod7128 from "module_7128" /* 7128 */;
import _mod7129 from "module_7129" /* 7129 */;
import _mod7130 from "module_7130" /* 7130 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7122.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7123.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7124.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7125.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7126.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7127.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7128.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7129.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7130.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7033.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7010.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7010.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7010.ExclusiveGesture(...items);
  }
};