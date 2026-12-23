// _runtime/07317_GestureObjects.js
import _mod7206 from "metro/07206__.js";
import _mod7229 from "metro/07229__.js";
import _mod7318 from "metro/07318__.js";
import _mod7319 from "metro/07319__.js";
import _mod7320 from "metro/07320__.js";
import _mod7321 from "metro/07321__.js";
import _mod7322 from "metro/07322__.js";
import _mod7323 from "metro/07323__.js";
import _mod7324 from "metro/07324__.js";
import _mod7325 from "metro/07325__.js";
import _mod7326 from "metro/07326__.js";

require = arg1;
const dependencyMap = arg6;

export const GestureObjects = {
  Tap() {
    const tapGesture = new _mod7318.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new _mod7319.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new _mod7320.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new _mod7321.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new _mod7322.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new _mod7323.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new _mod7324.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new _mod7325.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new _mod7326.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new _mod7229.HoverGesture();
    return hoverGesture;
  },
  Race() {
    items = [...arguments];
    return _mod7206.ComposedGesture(...items);
  },
  Simultaneous() {
    items = [...arguments];
    return _mod7206.SimultaneousGesture(...items);
  },
  Exclusive() {
    items = [...arguments];
    return _mod7206.ExclusiveGesture(...items);
  },
};
