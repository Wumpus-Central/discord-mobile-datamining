// _runtime/16656_setupURLPolyfill.js
import _modDef16658 from "metro/16658__.js";
import _mod16659 from "metro/16659__.js";
import _mod16672 from "metro/16672__.js";
import get_ActivityIndicator from "metro/16657__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16659__.js")) {
  arg5[key10016] = require("metro/16659__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16672__.js")) {
  arg5[key10020] = require("metro/16672__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16658.name + "@" + _modDef16658.version;
  globalThis.URL = _mod16659.URL;
  globalThis.URLSearchParams = _mod16672.URLSearchParams;
}
