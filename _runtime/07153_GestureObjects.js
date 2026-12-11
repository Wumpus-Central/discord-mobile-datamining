// _runtime/07153_GestureObjects.js
import _mod7042 from "metro/07042__.js";
import _mod7065 from "metro/07065__.js";
import _mod7154 from "metro/07154__.js";
import _mod7155 from "metro/07155__.js";
import _mod7156 from "metro/07156__.js";
import _mod7157 from "metro/07157__.js";
import _mod7158 from "metro/07158__.js";
import _mod7159 from "metro/07159__.js";
import _mod7160 from "metro/07160__.js";
import _mod7161 from "metro/07161__.js";
import _mod7162 from "metro/07162__.js";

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
  },
};
