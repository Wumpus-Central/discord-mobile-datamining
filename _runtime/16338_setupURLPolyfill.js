// _runtime/16338_setupURLPolyfill.js
import _modDef16340 from "metro/16340__.js";
import _mod16341 from "metro/16341__.js";
import _mod16354 from "metro/16354__.js";
import get_ActivityIndicator from "metro/16339__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16341__.js")) {
  arg5[key10016] = require("metro/16341__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16354__.js")) {
  arg5[key10020] = require("metro/16354__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16340.name + "@" + _modDef16340.version;
  globalThis.URL = _mod16341.URL;
  globalThis.URLSearchParams = _mod16354.URLSearchParams;
}
