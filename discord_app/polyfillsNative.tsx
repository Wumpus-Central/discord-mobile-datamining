// === Module 16877: polyfillsNative ===

// Module 16877 (polyfillsNative)
import q from "q" /* 1251 */;
import Buffer from "Buffer" /* 1270 */;
import _mod16972 from "module_16972" /* 16972 */;
import Logger from "Logger" /* 3 */;
import module_16878 from "module_16878" /* 16878 */;
import get_ActivityIndicator from "module_16948" /* 16948 */;
import _typeof from "module_16966" /* 16966 */;
import GetOption from "module_16969" /* 16969 */;
import size from "module_2" /* 2 */;

if (typeof process === "undefined") {
  const _window3 = window;
  window.process = {};
}
window.process.nextTick = setImmediate;
if (null == global.location) {
  global.location = { protocol: "https:", host: "discord.com" };
}
if (!global.self) {
  global.self = global;
}
if (null == window.crypto) {
  const _module5 = _mod16972;
  const _window = window;
  window.crypto = global.crypto;
}
if (null == global.Buffer) {
  global.Buffer = Buffer.Buffer;
}
if (null == global.__reanimatedWorkletInit) {
  global.__reanimatedWorkletInit = () => {

  };
}
const fn = function() {
  return Array.from(this);
};
Map.prototype.toJSON = fn;
Set.prototype.toJSON = fn;
let tmp7 = null != window.TextEncoder;
if (tmp7) {
  const _window2 = window;
  tmp7 = null != window.TextDecoder;
}
if (!tmp7) {
  const _module6 = q;
}
const result = size.fileFinishedImporting("polyfillsNative.tsx");