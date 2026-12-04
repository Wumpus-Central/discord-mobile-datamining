// _runtime/16078_setupURLPolyfill.js
import _modDef16080 from "metro/16080__.js";
import _mod16081 from "metro/16081__.js";
import _mod16094 from "metro/16094__.js";
import get_ActivityIndicator from "metro/16079__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16081__.js")) {
  arg5[key10016] = require("metro/16081__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16094__.js")) {
  arg5[key10020] = require("metro/16094__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16080.name + "@" + _modDef16080.version;
  globalThis.URL = _mod16081.URL;
  globalThis.URLSearchParams = _mod16094.URLSearchParams;
}
