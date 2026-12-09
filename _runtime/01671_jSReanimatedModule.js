// _runtime/01671_jSReanimatedModule.js
import _mod1672 from "metro/01672__.js";
import JSReanimated from "01701_JSReanimated.js";
import NativeReanimatedModule from "01706_NativeReanimatedModule.js";

if (_mod1672.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
