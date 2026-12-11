// === Module 7148: GestureObjects ===

// Module 7148 (GestureObjects)
import _mod7037 from "module_7037" /* 7037 */;
import _mod7060 from "module_7060" /* 7060 */;
import _mod7149 from "module_7149" /* 7149 */;
import _mod7150 from "module_7150" /* 7150 */;
import _mod7151 from "module_7151" /* 7151 */;
import _mod7152 from "module_7152" /* 7152 */;
import _mod7153 from "module_7153" /* 7153 */;
import _mod7154 from "module_7154" /* 7154 */;
import _mod7155 from "module_7155" /* 7155 */;
import _mod7156 from "module_7156" /* 7156 */;
import _mod7157 from "module_7157" /* 7157 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7149.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7150.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7151.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7152.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7153.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7154.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7155.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7156.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7157.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7060.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7037.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7037.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7037.ExclusiveGesture(...items);
  }
};