// _runtime/07053_GestureObjects.js
import _mod6942 from "metro/06942__.js";
import _mod6965 from "metro/06965__.js";
import _mod7054 from "metro/07054__.js";
import _mod7055 from "metro/07055__.js";
import _mod7056 from "metro/07056__.js";
import _mod7057 from "metro/07057__.js";
import _mod7058 from "metro/07058__.js";
import _mod7059 from "metro/07059__.js";
import _mod7060 from "metro/07060__.js";
import _mod7061 from "metro/07061__.js";
import _mod7062 from "metro/07062__.js";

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
  },
};
