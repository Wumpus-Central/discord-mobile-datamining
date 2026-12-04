// _runtime/01670_jSReanimatedModule.js
import _mod1671 from "metro/01671__.js";
import JSReanimated from "01700_JSReanimated.js";
import NativeReanimatedModule from "01705_NativeReanimatedModule.js";

if (_mod1671.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
