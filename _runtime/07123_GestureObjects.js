// === Module 7123: GestureObjects ===

// Module 7123 (GestureObjects)
import _mod7012 from "module_7012" /* 7012 */;
import _mod7035 from "module_7035" /* 7035 */;
import _mod7124 from "module_7124" /* 7124 */;
import _mod7125 from "module_7125" /* 7125 */;
import _mod7126 from "module_7126" /* 7126 */;
import _mod7127 from "module_7127" /* 7127 */;
import _mod7128 from "module_7128" /* 7128 */;
import _mod7129 from "module_7129" /* 7129 */;
import _mod7130 from "module_7130" /* 7130 */;
import _mod7131 from "module_7131" /* 7131 */;
import _mod7132 from "module_7132" /* 7132 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7124.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7125.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7126.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7127.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7128.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7129.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7130.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7131.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7132.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7035.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7012.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7012.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7012.ExclusiveGesture(...items);
  }
};