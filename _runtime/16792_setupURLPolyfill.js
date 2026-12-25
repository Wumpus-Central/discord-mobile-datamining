// === Module 16792: setupURLPolyfill ===

// Module 16792 (setupURLPolyfill)
import _modDef16794 from "module_16794" /* 16794 */;
import _mod16795 from "module_16795" /* 16795 */;
import _mod16808 from "module_16808" /* 16808 */;
import get_ActivityIndicator from "module_16793" /* 16793 */;

const require = globalThis.__r;

for (const key10016 in require("module_16795")) {
  arg5[key10016] = require("module_16795")[key10016];
  continue;
}
for (const key10020 in require("module_16808")) {
  arg5[key10020] = require("module_16808")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16794.name + "@" + _modDef16794.version;
  globalThis.URL = _mod16795.URL;
  globalThis.URLSearchParams = _mod16808.URLSearchParams;
}