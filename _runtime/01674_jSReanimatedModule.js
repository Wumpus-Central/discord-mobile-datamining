// === Module 1674: jSReanimatedModule ===

// Module 1674 (jSReanimatedModule)
import _mod1675 from "module_1675" /* 1675 */;
import JSReanimated from "JSReanimated" /* 1704 */;
import NativeReanimatedModule from "NativeReanimatedModule" /* 1709 */;

if (_mod1675.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;