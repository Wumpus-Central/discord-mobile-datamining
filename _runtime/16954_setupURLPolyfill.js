// _runtime/16954_setupURLPolyfill.js
import _modDef16956 from "metro/16956__.js";
import _mod16957 from "metro/16957__.js";
import _mod16970 from "metro/16970__.js";
import get_ActivityIndicator from "metro/16955__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16957__.js")) {
  arg5[key10016] = require("metro/16957__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16970__.js")) {
  arg5[key10020] = require("metro/16970__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16956.name + "@" + _modDef16956.version;
  globalThis.URL = _mod16957.URL;
  globalThis.URLSearchParams = _mod16970.URLSearchParams;
}
