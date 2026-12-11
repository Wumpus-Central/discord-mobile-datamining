// === Module 16216: polyfillsNative ===

// Module 16216 (polyfillsNative)
import q from "q" /* 1250 */;
import Buffer from "Buffer" /* 1269 */;
import _mod16311 from "module_16311" /* 16311 */;
import Logger from "Logger" /* 3 */;
import module_16217 from "module_16217" /* 16217 */;
import get_ActivityIndicator from "module_16287" /* 16287 */;
import _typeof from "module_16305" /* 16305 */;
import GetOption from "module_16308" /* 16308 */;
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
  const _module5 = _mod16311;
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