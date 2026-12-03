// _runtime/01669_jSReanimatedModule.js
import _mod1670 from "metro/01670__.js";
import JSReanimated from "01699_JSReanimated.js";
import NativeReanimatedModule from "01704_NativeReanimatedModule.js";

if (_mod1670.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
