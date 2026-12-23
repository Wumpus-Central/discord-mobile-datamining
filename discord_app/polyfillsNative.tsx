// === Module 16707: polyfillsNative ===

// Module 16707 (polyfillsNative)
import q from "q" /* 1251 */;
import Buffer from "Buffer" /* 1270 */;
import _mod16802 from "module_16802" /* 16802 */;
import Logger from "Logger" /* 3 */;
import module_16708 from "module_16708" /* 16708 */;
import get_ActivityIndicator from "module_16778" /* 16778 */;
import _typeof from "module_16796" /* 16796 */;
import GetOption from "module_16799" /* 16799 */;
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
  const _module5 = _mod16802;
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