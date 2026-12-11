// _runtime/16306_setupURLPolyfill.js
import _modDef16308 from "metro/16308__.js";
import _mod16309 from "metro/16309__.js";
import _mod16322 from "metro/16322__.js";
import get_ActivityIndicator from "metro/16307__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16309__.js")) {
  arg5[key10016] = require("metro/16309__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16322__.js")) {
  arg5[key10020] = require("metro/16322__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16308.name + "@" + _modDef16308.version;
  globalThis.URL = _mod16309.URL;
  globalThis.URLSearchParams = _mod16322.URLSearchParams;
}
