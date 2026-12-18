// discord_app/polyfillsNative.tsx
import q from "../_runtime/01251_q.js";
import Buffer from "../_runtime/01270_Buffer.js";
import _mod16614 from "../_runtime/metro/16614__.js";
import Logger from "modules/debug/Logger.tsx";
import 16520__ from "../_runtime/metro/16520__.js";
import get_ActivityIndicator from "../_runtime/metro/16590__.js";
import _typeof from "../_runtime/metro/16608__.js";
import GetOption from "../_runtime/metro/16611__.js";
import size from "../_runtime/metro/00002__.js";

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
  const _module5 = _mod16614;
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