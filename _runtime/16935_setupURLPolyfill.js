// === Module 16935: setupURLPolyfill ===

// Module 16935 (setupURLPolyfill)
import _modDef16937 from "module_16937" /* 16937 */;
import _mod16938 from "module_16938" /* 16938 */;
import _mod16951 from "module_16951" /* 16951 */;
import get_ActivityIndicator from "module_16936" /* 16936 */;

const require = globalThis.__r;

for (const key10016 in require("module_16938")) {
  arg5[key10016] = require("module_16938")[key10016];
  continue;
}
for (const key10020 in require("module_16951")) {
  arg5[key10020] = require("module_16951")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16937.name + "@" + _modDef16937.version;
  globalThis.URL = _mod16938.URL;
  globalThis.URLSearchParams = _mod16951.URLSearchParams;
}