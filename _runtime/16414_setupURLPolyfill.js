// _runtime/16414_setupURLPolyfill.js
import _modDef16416 from "metro/16416__.js";
import _mod16417 from "metro/16417__.js";
import _mod16430 from "metro/16430__.js";
import get_ActivityIndicator from "metro/16415__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16417__.js")) {
  arg5[key10016] = require("metro/16417__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16430__.js")) {
  arg5[key10020] = require("metro/16430__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16416.name + "@" + _modDef16416.version;
  globalThis.URL = _mod16417.URL;
  globalThis.URLSearchParams = _mod16430.URLSearchParams;
}
