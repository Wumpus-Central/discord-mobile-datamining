// === Module 16306: setupURLPolyfill ===

// Module 16306 (setupURLPolyfill)
import _modDef16308 from "module_16308" /* 16308 */;
import _mod16309 from "module_16309" /* 16309 */;
import _mod16322 from "module_16322" /* 16322 */;
import get_ActivityIndicator from "module_16307" /* 16307 */;

const require = globalThis.__r;

for (const key10016 in require("module_16309")) {
  arg5[key10016] = require("module_16309")[key10016];
  continue;
}
for (const key10020 in require("module_16322")) {
  arg5[key10020] = require("module_16322")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16308.name + "@" + _modDef16308.version;
  globalThis.URL = _mod16309.URL;
  globalThis.URLSearchParams = _mod16322.URLSearchParams;
}