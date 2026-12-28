// === Module 16800: setupURLPolyfill ===

// Module 16800 (setupURLPolyfill)
import _modDef16802 from "module_16802" /* 16802 */;
import _mod16803 from "module_16803" /* 16803 */;
import _mod16816 from "module_16816" /* 16816 */;
import get_ActivityIndicator from "module_16801" /* 16801 */;

const require = globalThis.__r;

for (const key10016 in require("module_16803")) {
  arg5[key10016] = require("module_16803")[key10016];
  continue;
}
for (const key10020 in require("module_16816")) {
  arg5[key10020] = require("module_16816")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16802.name + "@" + _modDef16802.version;
  globalThis.URL = _mod16803.URL;
  globalThis.URLSearchParams = _mod16816.URLSearchParams;
}