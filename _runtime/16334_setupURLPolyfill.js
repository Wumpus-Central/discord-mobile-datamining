// === Module 16334: setupURLPolyfill ===

// Module 16334 (setupURLPolyfill)
import _modDef16336 from "module_16336" /* 16336 */;
import _mod16337 from "module_16337" /* 16337 */;
import _mod16350 from "module_16350" /* 16350 */;
import get_ActivityIndicator from "module_16335" /* 16335 */;

const require = globalThis.__r;

for (const key10016 in require("module_16337")) {
  arg5[key10016] = require("module_16337")[key10016];
  continue;
}
for (const key10020 in require("module_16350")) {
  arg5[key10020] = require("module_16350")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16336.name + "@" + _modDef16336.version;
  globalThis.URL = _mod16337.URL;
  globalThis.URLSearchParams = _mod16350.URLSearchParams;
}