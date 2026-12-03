// _runtime/01668_jSReanimatedModule.js
import _mod1669 from "metro/01669__.js";
import JSReanimated from "01698_JSReanimated.js";
import NativeReanimatedModule from "01703_NativeReanimatedModule.js";

if (_mod1669.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
