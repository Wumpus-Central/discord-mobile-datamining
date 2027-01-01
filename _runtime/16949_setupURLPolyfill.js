// _runtime/16949_setupURLPolyfill.js
import _modDef16951 from "metro/16951__.js";
import _mod16952 from "metro/16952__.js";
import _mod16965 from "metro/16965__.js";
import get_ActivityIndicator from "metro/16950__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16952__.js")) {
  arg5[key10016] = require("metro/16952__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16965__.js")) {
  arg5[key10020] = require("metro/16965__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16951.name + "@" + _modDef16951.version;
  globalThis.URL = _mod16952.URL;
  globalThis.URLSearchParams = _mod16965.URLSearchParams;
}
