// === Module 1671: jSReanimatedModule ===

// Module 1671 (jSReanimatedModule)
import _mod1672 from "module_1672" /* 1672 */;
import JSReanimated from "JSReanimated" /* 1701 */;
import NativeReanimatedModule from "NativeReanimatedModule" /* 1706 */;

if (_mod1672.IS_JEST) {
  const _module = JSReanimated;
  let jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = NativeReanimatedModule;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;