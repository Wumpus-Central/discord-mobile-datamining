// === Module 7153: GestureObjects ===

// Module 7153 (GestureObjects)
import _mod7042 from "module_7042" /* 7042 */;
import _mod7065 from "module_7065" /* 7065 */;
import _mod7154 from "module_7154" /* 7154 */;
import _mod7155 from "module_7155" /* 7155 */;
import _mod7156 from "module_7156" /* 7156 */;
import _mod7157 from "module_7157" /* 7157 */;
import _mod7158 from "module_7158" /* 7158 */;
import _mod7159 from "module_7159" /* 7159 */;
import _mod7160 from "module_7160" /* 7160 */;
import _mod7161 from "module_7161" /* 7161 */;
import _mod7162 from "module_7162" /* 7162 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7154.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7155.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7156.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7157.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7158.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7159.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7160.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7161.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7162.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7065.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7042.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7042.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7042.ExclusiveGesture(...items);
  }
};