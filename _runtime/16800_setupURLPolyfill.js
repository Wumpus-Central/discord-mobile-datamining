// _runtime/16800_setupURLPolyfill.js
import _modDef16802 from "metro/16802__.js";
import _mod16803 from "metro/16803__.js";
import _mod16816 from "metro/16816__.js";
import get_ActivityIndicator from "metro/16801__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16803__.js")) {
  arg5[key10016] = require("metro/16803__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16816__.js")) {
  arg5[key10020] = require("metro/16816__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16802.name + "@" + _modDef16802.version;
  globalThis.URL = _mod16803.URL;
  globalThis.URLSearchParams = _mod16816.URLSearchParams;
}
