// _runtime/16468_setupURLPolyfill.js
import _modDef16470 from "metro/16470__.js";
import _mod16471 from "metro/16471__.js";
import _mod16484 from "metro/16484__.js";
import get_ActivityIndicator from "metro/16469__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16471__.js")) {
  arg5[key10016] = require("metro/16471__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16484__.js")) {
  arg5[key10020] = require("metro/16484__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16470.name + "@" + _modDef16470.version;
  globalThis.URL = _mod16471.URL;
  globalThis.URLSearchParams = _mod16484.URLSearchParams;
}
