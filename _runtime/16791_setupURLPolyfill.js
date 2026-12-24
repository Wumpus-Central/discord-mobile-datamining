// === Module 16791: setupURLPolyfill ===

// Module 16791 (setupURLPolyfill)
import _modDef16793 from "module_16793" /* 16793 */;
import _mod16794 from "module_16794" /* 16794 */;
import _mod16807 from "module_16807" /* 16807 */;
import get_ActivityIndicator from "module_16792" /* 16792 */;

const require = globalThis.__r;

for (const key10016 in require("module_16794")) {
  arg5[key10016] = require("module_16794")[key10016];
  continue;
}
for (const key10020 in require("module_16807")) {
  arg5[key10020] = require("module_16807")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16793.name + "@" + _modDef16793.version;
  globalThis.URL = _mod16794.URL;
  globalThis.URLSearchParams = _mod16807.URLSearchParams;
}