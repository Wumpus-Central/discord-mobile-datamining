// === Module 7224: GestureObjects ===

// Module 7224 (GestureObjects)
import _mod7113 from "module_7113" /* 7113 */;
import _mod7136 from "module_7136" /* 7136 */;
import _mod7225 from "module_7225" /* 7225 */;
import _mod7226 from "module_7226" /* 7226 */;
import _mod7227 from "module_7227" /* 7227 */;
import _mod7228 from "module_7228" /* 7228 */;
import _mod7229 from "module_7229" /* 7229 */;
import _mod7230 from "module_7230" /* 7230 */;
import _mod7231 from "module_7231" /* 7231 */;
import _mod7232 from "module_7232" /* 7232 */;
import _mod7233 from "module_7233" /* 7233 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7225.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7226.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7227.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7228.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7229.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7230.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7231.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7232.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7233.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7136.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7113.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7113.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7113.ExclusiveGesture(...items);
  }
};