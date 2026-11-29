// _runtime/15808_setupURLPolyfill.js
import _modDef15810 from "metro/15810__.js";
import _mod15811 from "metro/15811__.js";
import _mod15824 from "metro/15824__.js";
import get_ActivityIndicator from "metro/15809__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/15811__.js")) {
  arg5[key10016] = require("metro/15811__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/15824__.js")) {
  arg5[key10020] = require("metro/15824__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef15810.name + "@" + _modDef15810.version;
  globalThis.URL = _mod15811.URL;
  globalThis.URLSearchParams = _mod15824.URLSearchParams;
}
