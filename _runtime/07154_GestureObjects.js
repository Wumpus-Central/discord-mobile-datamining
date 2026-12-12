// === Module 7154: GestureObjects ===

// Module 7154 (GestureObjects)
import _mod7043 from "module_7043" /* 7043 */;
import _mod7066 from "module_7066" /* 7066 */;
import _mod7155 from "module_7155" /* 7155 */;
import _mod7156 from "module_7156" /* 7156 */;
import _mod7157 from "module_7157" /* 7157 */;
import _mod7158 from "module_7158" /* 7158 */;
import _mod7159 from "module_7159" /* 7159 */;
import _mod7160 from "module_7160" /* 7160 */;
import _mod7161 from "module_7161" /* 7161 */;
import _mod7162 from "module_7162" /* 7162 */;
import _mod7163 from "module_7163" /* 7163 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7155.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7156.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7157.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7158.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7159.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7160.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7161.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7162.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7163.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7066.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7043.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7043.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7043.ExclusiveGesture(...items);
  }
};