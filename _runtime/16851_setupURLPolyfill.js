// _runtime/16851_setupURLPolyfill.js
import _modDef16853 from "metro/16853__.js";
import _mod16854 from "metro/16854__.js";
import _mod16867 from "metro/16867__.js";
import get_ActivityIndicator from "metro/16852__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16854__.js")) {
  arg5[key10016] = require("metro/16854__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16867__.js")) {
  arg5[key10020] = require("metro/16867__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16853.name + "@" + _modDef16853.version;
  globalThis.URL = _mod16854.URL;
  globalThis.URLSearchParams = _mod16867.URLSearchParams;
}
