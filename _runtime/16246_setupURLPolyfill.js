// _runtime/16246_setupURLPolyfill.js
import _modDef16248 from "metro/16248__.js";
import _mod16249 from "metro/16249__.js";
import _mod16262 from "metro/16262__.js";
import get_ActivityIndicator from "metro/16247__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16249__.js")) {
  arg5[key10016] = require("metro/16249__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16262__.js")) {
  arg5[key10020] = require("metro/16262__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16248.name + "@" + _modDef16248.version;
  globalThis.URL = _mod16249.URL;
  globalThis.URLSearchParams = _mod16262.URLSearchParams;
}
