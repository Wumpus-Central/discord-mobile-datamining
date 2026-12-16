// _runtime/01672_jSReanimatedModule.js
import _mod1673 from "metro/01673__.js";
import JSReanimated from "01702_JSReanimated.js";
import NativeReanimatedModule from "01707_NativeReanimatedModule.js";

if (_mod1673.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
