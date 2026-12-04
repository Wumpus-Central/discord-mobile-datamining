// _runtime/16079_setupURLPolyfill.js
import _modDef16081 from "metro/16081__.js";
import _mod16082 from "metro/16082__.js";
import _mod16095 from "metro/16095__.js";
import get_ActivityIndicator from "metro/16080__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16082__.js")) {
  arg5[key10016] = require("metro/16082__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16095__.js")) {
  arg5[key10020] = require("metro/16095__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16081.name + "@" + _modDef16081.version;
  globalThis.URL = _mod16082.URL;
  globalThis.URLSearchParams = _mod16095.URLSearchParams;
}
