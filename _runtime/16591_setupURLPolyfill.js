// === Module 16591: setupURLPolyfill ===

// Module 16591 (setupURLPolyfill)
import _modDef16593 from "module_16593" /* 16593 */;
import _mod16594 from "module_16594" /* 16594 */;
import _mod16607 from "module_16607" /* 16607 */;
import get_ActivityIndicator from "module_16592" /* 16592 */;

const require = globalThis.__r;

for (const key10016 in require("module_16594")) {
  arg5[key10016] = require("module_16594")[key10016];
  continue;
}
for (const key10020 in require("module_16607")) {
  arg5[key10020] = require("module_16607")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16593.name + "@" + _modDef16593.version;
  globalThis.URL = _mod16594.URL;
  globalThis.URLSearchParams = _mod16607.URLSearchParams;
}