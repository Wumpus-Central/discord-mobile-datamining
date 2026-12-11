// _runtime/16288_setupURLPolyfill.js
import _modDef16290 from "metro/16290__.js";
import _mod16291 from "metro/16291__.js";
import _mod16304 from "metro/16304__.js";
import get_ActivityIndicator from "metro/16289__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16291__.js")) {
  arg5[key10016] = require("metro/16291__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16304__.js")) {
  arg5[key10020] = require("metro/16304__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16290.name + "@" + _modDef16290.version;
  globalThis.URL = _mod16291.URL;
  globalThis.URLSearchParams = _mod16304.URLSearchParams;
}
