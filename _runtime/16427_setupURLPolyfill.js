// === Module 16427: setupURLPolyfill ===

// Module 16427 (setupURLPolyfill)
import _modDef16429 from "module_16429" /* 16429 */;
import _mod16430 from "module_16430" /* 16430 */;
import _mod16443 from "module_16443" /* 16443 */;
import get_ActivityIndicator from "module_16428" /* 16428 */;

const require = globalThis.__r;

for (const key10016 in require("module_16430")) {
  arg5[key10016] = require("module_16430")[key10016];
  continue;
}
for (const key10020 in require("module_16443")) {
  arg5[key10020] = require("module_16443")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16429.name + "@" + _modDef16429.version;
  globalThis.URL = _mod16430.URL;
  globalThis.URLSearchParams = _mod16443.URLSearchParams;
}