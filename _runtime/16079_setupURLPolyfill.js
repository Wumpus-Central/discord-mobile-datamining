// === Module 16079: setupURLPolyfill ===

// Module 16079 (setupURLPolyfill)
import _modDef16081 from "module_16081" /* 16081 */;
import _mod16082 from "module_16082" /* 16082 */;
import _mod16095 from "module_16095" /* 16095 */;
import get_ActivityIndicator from "module_16080" /* 16080 */;

const require = globalThis.__r;

for (const key10016 in require("module_16082")) {
  arg5[key10016] = require("module_16082")[key10016];
  continue;
}
for (const key10020 in require("module_16095")) {
  arg5[key10020] = require("module_16095")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16081.name + "@" + _modDef16081.version;
  globalThis.URL = _mod16082.URL;
  globalThis.URLSearchParams = _mod16095.URLSearchParams;
}