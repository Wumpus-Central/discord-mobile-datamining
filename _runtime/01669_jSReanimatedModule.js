// === Module 1669: jSReanimatedModule ===

// Module 1669 (jSReanimatedModule)
import _mod1670 from "module_1670" /* 1670 */;
import JSReanimated from "JSReanimated" /* 1699 */;
import NativeReanimatedModule from "NativeReanimatedModule" /* 1704 */;

if (_mod1670.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;