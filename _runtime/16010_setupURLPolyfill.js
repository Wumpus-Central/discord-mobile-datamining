// _runtime/16010_setupURLPolyfill.js
import _modDef16012 from "metro/16012__.js";
import _mod16013 from "metro/16013__.js";
import _mod16026 from "metro/16026__.js";
import get_ActivityIndicator from "metro/16011__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16013__.js")) {
  arg5[key10016] = require("metro/16013__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16026__.js")) {
  arg5[key10020] = require("metro/16026__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16012.name + "@" + _modDef16012.version;
  globalThis.URL = _mod16013.URL;
  globalThis.URLSearchParams = _mod16026.URLSearchParams;
}
