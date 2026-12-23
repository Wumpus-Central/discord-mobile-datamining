// === Module 1652: nativeEventEmitter ===

// Module 1652 (nativeEventEmitter)
import KeyboardController from "KeyboardController" /* 1653 */;
import _mod1654 from "module_1654" /* 1654 */;
import _mod1655 from "module_1655" /* 1655 */;
import _mod1656 from "module_1656" /* 1656 */;
import _mod1657 from "module_1657" /* 1657 */;
import _mod1658 from "module_1658" /* 1658 */;
import _mod1659 from "module_1659" /* 1659 */;
import get_ActivityIndicator from "module_17" /* 17 */;

({ NativeEventEmitter, Platform } = get_ActivityIndicator);
if (KeyboardController.default) {
  let _default = KeyboardController.default;
} else {
  const _Proxy = Proxy;
  const obj = {
    get() {
        const error = new Error("The package 'react-native-keyboard-controller' doesn't seem to be linked. Make sure: \n\n- You rebuilt the app after installing the package\n- You are not using Expo Go\n");
        throw error;
      }
  };
  _default = new Proxy({}, obj);
}
let c0 = "KeyboardController::";
const nativeEventEmitter = new NativeEventEmitter(_default);
if (Platform.Version >= 30) {
  let fn = _mod1654.default;
} else {
  fn = (children) => children.children;
}

export const KeyboardControllerNative = _default;
export const KeyboardEvents = {
  addListener(arg0, arg1) {
    return nativeEventEmitter.addListener(c0 + arg0, arg1);
  }
};
export const FocusedInputEvents = {
  addListener(arg0, arg1) {
    return nativeEventEmitter.addListener(c0 + arg0, arg1);
  }
};
export const WindowDimensionsEvents = {
  addListener(arg0, arg1) {
    return nativeEventEmitter.addListener(c0 + arg0, arg1);
  }
};
export const KeyboardControllerView = _mod1655.default;
export const KeyboardControllerViewCommands = _mod1655.Commands;
export const KeyboardGestureArea = fn;
export const RCTOverKeyboardView = _mod1656.default;
export const KeyboardBackgroundView = _mod1657.default;
export (children) => children.children
export const ClippingScrollView = _mod1658.default;
export const RCTKeyboardToolbarGroupView = _mod1659.default;