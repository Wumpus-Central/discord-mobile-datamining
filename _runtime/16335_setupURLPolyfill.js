// === Module 16335: setupURLPolyfill ===

// Module 16335 (setupURLPolyfill)
import _modDef16337 from "module_16337" /* 16337 */;
import _mod16338 from "module_16338" /* 16338 */;
import _mod16351 from "module_16351" /* 16351 */;
import get_ActivityIndicator from "module_16336" /* 16336 */;

const require = globalThis.__r;

for (const key10016 in require("module_16338")) {
  arg5[key10016] = require("module_16338")[key10016];
  continue;
}
for (const key10020 in require("module_16351")) {
  arg5[key10020] = require("module_16351")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16337.name + "@" + _modDef16337.version;
  globalThis.URL = _mod16338.URL;
  globalThis.URLSearchParams = _mod16351.URLSearchParams;
}