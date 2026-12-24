// _runtime/16791_setupURLPolyfill.js
import _modDef16793 from "metro/16793__.js";
import _mod16794 from "metro/16794__.js";
import _mod16807 from "metro/16807__.js";
import get_ActivityIndicator from "metro/16792__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16794__.js")) {
  arg5[key10016] = require("metro/16794__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16807__.js")) {
  arg5[key10020] = require("metro/16807__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16793.name + "@" + _modDef16793.version;
  globalThis.URL = _mod16794.URL;
  globalThis.URLSearchParams = _mod16807.URLSearchParams;
}
