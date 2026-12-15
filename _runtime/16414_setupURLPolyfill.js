// === Module 16414: setupURLPolyfill ===

// Module 16414 (setupURLPolyfill)
import _modDef16416 from "module_16416" /* 16416 */;
import _mod16417 from "module_16417" /* 16417 */;
import _mod16430 from "module_16430" /* 16430 */;
import get_ActivityIndicator from "module_16415" /* 16415 */;

const require = globalThis.__r;

for (const key10016 in require("module_16417")) {
  arg5[key10016] = require("module_16417")[key10016];
  continue;
}
for (const key10020 in require("module_16430")) {
  arg5[key10020] = require("module_16430")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16416.name + "@" + _modDef16416.version;
  globalThis.URL = _mod16417.URL;
  globalThis.URLSearchParams = _mod16430.URLSearchParams;
}