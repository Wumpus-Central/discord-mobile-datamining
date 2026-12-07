// _runtime/16206_setupURLPolyfill.js
import _modDef16208 from "metro/16208__.js";
import _mod16209 from "metro/16209__.js";
import _mod16222 from "metro/16222__.js";
import get_ActivityIndicator from "metro/16207__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16209__.js")) {
  arg5[key10016] = require("metro/16209__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16222__.js")) {
  arg5[key10020] = require("metro/16222__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16208.name + "@" + _modDef16208.version;
  globalThis.URL = _mod16209.URL;
  globalThis.URLSearchParams = _mod16222.URLSearchParams;
}
