// === Module 7218: GestureObjects ===

// Module 7218 (GestureObjects)
import _mod7107 from "module_7107" /* 7107 */;
import _mod7130 from "module_7130" /* 7130 */;
import _mod7219 from "module_7219" /* 7219 */;
import _mod7220 from "module_7220" /* 7220 */;
import _mod7221 from "module_7221" /* 7221 */;
import _mod7222 from "module_7222" /* 7222 */;
import _mod7223 from "module_7223" /* 7223 */;
import _mod7224 from "module_7224" /* 7224 */;
import _mod7225 from "module_7225" /* 7225 */;
import _mod7226 from "module_7226" /* 7226 */;
import _mod7227 from "module_7227" /* 7227 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7219.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7220.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7221.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7222.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7223.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7224.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7225.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7226.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7227.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7130.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7107.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7107.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7107.ExclusiveGesture(...items);
  }
};