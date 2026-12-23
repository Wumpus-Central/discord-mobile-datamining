// _runtime/16781_setupURLPolyfill.js
import _modDef16783 from "metro/16783__.js";
import _mod16784 from "metro/16784__.js";
import _mod16797 from "metro/16797__.js";
import get_ActivityIndicator from "metro/16782__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16784__.js")) {
  arg5[key10016] = require("metro/16784__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16797__.js")) {
  arg5[key10020] = require("metro/16797__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16783.name + "@" + _modDef16783.version;
  globalThis.URL = _mod16784.URL;
  globalThis.URLSearchParams = _mod16797.URLSearchParams;
}
