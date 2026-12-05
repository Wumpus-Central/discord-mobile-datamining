// _runtime/16150_setupURLPolyfill.js
import _modDef16152 from "metro/16152__.js";
import _mod16153 from "metro/16153__.js";
import _mod16166 from "metro/16166__.js";
import get_ActivityIndicator from "metro/16151__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16153__.js")) {
  arg5[key10016] = require("metro/16153__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16166__.js")) {
  arg5[key10020] = require("metro/16166__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16152.name + "@" + _modDef16152.version;
  globalThis.URL = _mod16153.URL;
  globalThis.URLSearchParams = _mod16166.URLSearchParams;
}
