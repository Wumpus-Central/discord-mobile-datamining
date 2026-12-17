// === Module 1673: jSReanimatedModule ===

// Module 1673 (jSReanimatedModule)
import _mod1674 from "module_1674" /* 1674 */;
import JSReanimated from "JSReanimated" /* 1703 */;
import NativeReanimatedModule from "NativeReanimatedModule" /* 1708 */;

if (_mod1674.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;