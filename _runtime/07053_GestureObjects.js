// === Module 7053: GestureObjects ===

// Module 7053 (GestureObjects)
import _mod6942 from "module_6942" /* 6942 */;
import _mod6965 from "module_6965" /* 6965 */;
import _mod7054 from "module_7054" /* 7054 */;
import _mod7055 from "module_7055" /* 7055 */;
import _mod7056 from "module_7056" /* 7056 */;
import _mod7057 from "module_7057" /* 7057 */;
import _mod7058 from "module_7058" /* 7058 */;
import _mod7059 from "module_7059" /* 7059 */;
import _mod7060 from "module_7060" /* 7060 */;
import _mod7061 from "module_7061" /* 7061 */;
import _mod7062 from "module_7062" /* 7062 */;

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7054.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7055.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7056.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7057.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7058.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7059.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7060.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7061.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7062.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod6965.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod6942.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod6942.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod6942.ExclusiveGesture(...items);
  }
};