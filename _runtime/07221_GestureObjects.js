// === Module 7221: GestureObjects ===

// Module 7221 (GestureObjects)
import _mod7110 from "module_7110" /* 7110 */;
import _mod7133 from "module_7133" /* 7133 */;
import _mod7222 from "module_7222" /* 7222 */;
import _mod7223 from "module_7223" /* 7223 */;
import _mod7224 from "module_7224" /* 7224 */;
import _mod7225 from "module_7225" /* 7225 */;
import _mod7226 from "module_7226" /* 7226 */;
import _mod7227 from "module_7227" /* 7227 */;
import _mod7228 from "module_7228" /* 7228 */;
import _mod7229 from "module_7229" /* 7229 */;
import _mod7230 from "module_7230" /* 7230 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7222.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7223.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7224.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7225.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7226.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7227.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7228.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7229.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7230.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7133.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7110.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7110.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7110.ExclusiveGesture(...items);
  }
};