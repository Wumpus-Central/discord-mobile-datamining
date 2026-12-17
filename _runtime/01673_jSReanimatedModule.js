// _runtime/01673_jSReanimatedModule.js
import _mod1674 from "metro/01674__.js";
import JSReanimated from "01703_JSReanimated.js";
import NativeReanimatedModule from "01708_NativeReanimatedModule.js";

if (_mod1674.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
