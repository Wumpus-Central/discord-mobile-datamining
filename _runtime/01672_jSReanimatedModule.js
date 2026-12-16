// === Module 1672: jSReanimatedModule ===

// Module 1672 (jSReanimatedModule)
import _mod1673 from "module_1673" /* 1673 */;
import JSReanimated from "JSReanimated" /* 1702 */;
import NativeReanimatedModule from "NativeReanimatedModule" /* 1707 */;

if (_mod1673.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;