// _runtime/16334_setupURLPolyfill.js
import _modDef16336 from "metro/16336__.js";
import _mod16337 from "metro/16337__.js";
import _mod16350 from "metro/16350__.js";
import get_ActivityIndicator from "metro/16335__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16337__.js")) {
  arg5[key10016] = require("metro/16337__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16350__.js")) {
  arg5[key10020] = require("metro/16350__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16336.name + "@" + _modDef16336.version;
  globalThis.URL = _mod16337.URL;
  globalThis.URLSearchParams = _mod16350.URLSearchParams;
}
