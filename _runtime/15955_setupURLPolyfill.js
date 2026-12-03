// _runtime/15955_setupURLPolyfill.js
import _modDef15957 from "metro/15957__.js";
import _mod15958 from "metro/15958__.js";
import _mod15971 from "metro/15971__.js";
import get_ActivityIndicator from "metro/15956__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/15958__.js")) {
  arg5[key10016] = require("metro/15958__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/15971__.js")) {
  arg5[key10020] = require("metro/15971__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef15957.name + "@" + _modDef15957.version;
  globalThis.URL = _mod15958.URL;
  globalThis.URLSearchParams = _mod15971.URLSearchParams;
}
