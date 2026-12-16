// _runtime/16429_setupURLPolyfill.js
import _modDef16431 from "metro/16431__.js";
import _mod16432 from "metro/16432__.js";
import _mod16445 from "metro/16445__.js";
import get_ActivityIndicator from "metro/16430__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16432__.js")) {
  arg5[key10016] = require("metro/16432__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16445__.js")) {
  arg5[key10020] = require("metro/16445__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16431.name + "@" + _modDef16431.version;
  globalThis.URL = _mod16432.URL;
  globalThis.URLSearchParams = _mod16445.URLSearchParams;
}
