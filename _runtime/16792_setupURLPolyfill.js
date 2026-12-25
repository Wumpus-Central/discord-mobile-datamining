// _runtime/16792_setupURLPolyfill.js
import _modDef16794 from "metro/16794__.js";
import _mod16795 from "metro/16795__.js";
import _mod16808 from "metro/16808__.js";
import get_ActivityIndicator from "metro/16793__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16795__.js")) {
  arg5[key10016] = require("metro/16795__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16808__.js")) {
  arg5[key10020] = require("metro/16808__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16794.name + "@" + _modDef16794.version;
  globalThis.URL = _mod16795.URL;
  globalThis.URLSearchParams = _mod16808.URLSearchParams;
}
