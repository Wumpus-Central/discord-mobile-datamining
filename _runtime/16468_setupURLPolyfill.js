// === Module 16468: setupURLPolyfill ===

// Module 16468 (setupURLPolyfill)
import _modDef16470 from "module_16470" /* 16470 */;
import _mod16471 from "module_16471" /* 16471 */;
import _mod16484 from "module_16484" /* 16484 */;
import get_ActivityIndicator from "module_16469" /* 16469 */;

const require = globalThis.__r;

for (const key10016 in require("module_16471")) {
  arg5[key10016] = require("module_16471")[key10016];
  continue;
}
for (const key10020 in require("module_16484")) {
  arg5[key10020] = require("module_16484")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16470.name + "@" + _modDef16470.version;
  globalThis.URL = _mod16471.URL;
  globalThis.URLSearchParams = _mod16484.URLSearchParams;
}