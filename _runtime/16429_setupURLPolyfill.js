// === Module 16429: setupURLPolyfill ===

// Module 16429 (setupURLPolyfill)
import _modDef16431 from "module_16431" /* 16431 */;
import _mod16432 from "module_16432" /* 16432 */;
import _mod16445 from "module_16445" /* 16445 */;
import get_ActivityIndicator from "module_16430" /* 16430 */;

const require = globalThis.__r;

for (const key10016 in require("module_16432")) {
  arg5[key10016] = require("module_16432")[key10016];
  continue;
}
for (const key10020 in require("module_16445")) {
  arg5[key10020] = require("module_16445")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16431.name + "@" + _modDef16431.version;
  globalThis.URL = _mod16432.URL;
  globalThis.URLSearchParams = _mod16445.URLSearchParams;
}