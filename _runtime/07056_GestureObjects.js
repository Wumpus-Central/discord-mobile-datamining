// _runtime/07056_GestureObjects.js
import _mod6945 from "metro/06945__.js";
import _mod6968 from "metro/06968__.js";
import _mod7057 from "metro/07057__.js";
import _mod7058 from "metro/07058__.js";
import _mod7059 from "metro/07059__.js";
import _mod7060 from "metro/07060__.js";
import _mod7061 from "metro/07061__.js";
import _mod7062 from "metro/07062__.js";
import _mod7063 from "metro/07063__.js";
import _mod7064 from "metro/07064__.js";
import _mod7065 from "metro/07065__.js";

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
  },
};
