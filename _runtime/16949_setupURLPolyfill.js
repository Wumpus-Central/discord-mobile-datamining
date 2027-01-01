// === Module 16949: setupURLPolyfill ===

// Module 16949 (setupURLPolyfill)
import _modDef16951 from "module_16951" /* 16951 */;
import _mod16952 from "module_16952" /* 16952 */;
import _mod16965 from "module_16965" /* 16965 */;
import get_ActivityIndicator from "module_16950" /* 16950 */;

const require = globalThis.__r;

for (const key10016 in require("module_16952")) {
  arg5[key10016] = require("module_16952")[key10016];
  continue;
}
for (const key10020 in require("module_16965")) {
  arg5[key10020] = require("module_16965")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16951.name + "@" + _modDef16951.version;
  globalThis.URL = _mod16952.URL;
  globalThis.URLSearchParams = _mod16965.URLSearchParams;
}