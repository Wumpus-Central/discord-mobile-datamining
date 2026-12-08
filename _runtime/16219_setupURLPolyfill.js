// _runtime/16219_setupURLPolyfill.js
import _modDef16221 from "metro/16221__.js";
import _mod16222 from "metro/16222__.js";
import _mod16235 from "metro/16235__.js";
import get_ActivityIndicator from "metro/16220__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16222__.js")) {
  arg5[key10016] = require("metro/16222__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16235__.js")) {
  arg5[key10020] = require("metro/16235__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16221.name + "@" + _modDef16221.version;
  globalThis.URL = _mod16222.URL;
  globalThis.URLSearchParams = _mod16235.URLSearchParams;
}
