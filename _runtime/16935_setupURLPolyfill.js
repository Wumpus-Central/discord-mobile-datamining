// _runtime/16935_setupURLPolyfill.js
import _modDef16937 from "metro/16937__.js";
import _mod16938 from "metro/16938__.js";
import _mod16951 from "metro/16951__.js";
import get_ActivityIndicator from "metro/16936__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16938__.js")) {
  arg5[key10016] = require("metro/16938__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16951__.js")) {
  arg5[key10020] = require("metro/16951__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16937.name + "@" + _modDef16937.version;
  globalThis.URL = _mod16938.URL;
  globalThis.URLSearchParams = _mod16951.URLSearchParams;
}
