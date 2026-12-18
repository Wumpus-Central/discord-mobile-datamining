// _runtime/16591_setupURLPolyfill.js
import _modDef16593 from "metro/16593__.js";
import _mod16594 from "metro/16594__.js";
import _mod16607 from "metro/16607__.js";
import get_ActivityIndicator from "metro/16592__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16594__.js")) {
  arg5[key10016] = require("metro/16594__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16607__.js")) {
  arg5[key10020] = require("metro/16607__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16593.name + "@" + _modDef16593.version;
  globalThis.URL = _mod16594.URL;
  globalThis.URLSearchParams = _mod16607.URLSearchParams;
}
