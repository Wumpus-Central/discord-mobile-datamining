// _runtime/16335_setupURLPolyfill.js
import _modDef16337 from "metro/16337__.js";
import _mod16338 from "metro/16338__.js";
import _mod16351 from "metro/16351__.js";
import get_ActivityIndicator from "metro/16336__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16338__.js")) {
  arg5[key10016] = require("metro/16338__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16351__.js")) {
  arg5[key10020] = require("metro/16351__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16337.name + "@" + _modDef16337.version;
  globalThis.URL = _mod16338.URL;
  globalThis.URLSearchParams = _mod16351.URLSearchParams;
}
