// === Module 7056: GestureObjects ===

// Module 7056 (GestureObjects)
import _mod6945 from "module_6945" /* 6945 */;
import _mod6968 from "module_6968" /* 6968 */;
import _mod7057 from "module_7057" /* 7057 */;
import _mod7058 from "module_7058" /* 7058 */;
import _mod7059 from "module_7059" /* 7059 */;
import _mod7060 from "module_7060" /* 7060 */;
import _mod7061 from "module_7061" /* 7061 */;
import _mod7062 from "module_7062" /* 7062 */;
import _mod7063 from "module_7063" /* 7063 */;
import _mod7064 from "module_7064" /* 7064 */;
import _mod7065 from "module_7065" /* 7065 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7057.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7058.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7059.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7060.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7061.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7062.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7063.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7064.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7065.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod6968.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod6945.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod6945.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod6945.ExclusiveGesture(...items);
  }
};