// _runtime/01674_jSReanimatedModule.js
import _mod1675 from "metro/01675__.js";
import JSReanimated from "01704_JSReanimated.js";
import NativeReanimatedModule from "01709_NativeReanimatedModule.js";

if (_mod1675.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
