// === Module 1670: jSReanimatedModule ===

// Module 1670 (jSReanimatedModule)
import _mod1671 from "module_1671" /* 1671 */;
import JSReanimated from "JSReanimated" /* 1700 */;
import NativeReanimatedModule from "NativeReanimatedModule" /* 1705 */;

if (_mod1671.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;