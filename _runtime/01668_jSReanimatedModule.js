// === Module 1668: jSReanimatedModule ===

// Module 1668 (jSReanimatedModule)
import _mod1669 from "module_1669" /* 1669 */;
import JSReanimated from "JSReanimated" /* 1698 */;
import NativeReanimatedModule from "NativeReanimatedModule" /* 1703 */;

if (_mod1669.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;