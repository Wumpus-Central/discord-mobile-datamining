// _runtime/07154_GestureObjects.js
import _mod7043 from "metro/07043__.js";
import _mod7066 from "metro/07066__.js";
import _mod7155 from "metro/07155__.js";
import _mod7156 from "metro/07156__.js";
import _mod7157 from "metro/07157__.js";
import _mod7158 from "metro/07158__.js";
import _mod7159 from "metro/07159__.js";
import _mod7160 from "metro/07160__.js";
import _mod7161 from "metro/07161__.js";
import _mod7162 from "metro/07162__.js";
import _mod7163 from "metro/07163__.js";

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
  },
};
