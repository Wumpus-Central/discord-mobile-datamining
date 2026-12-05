// === Module 16150: setupURLPolyfill ===

// Module 16150 (setupURLPolyfill)
import _modDef16152 from "module_16152" /* 16152 */;
import _mod16153 from "module_16153" /* 16153 */;
import _mod16166 from "module_16166" /* 16166 */;
import get_ActivityIndicator from "module_16151" /* 16151 */;

const require = globalThis.__r;

for (const key10016 in require("module_16153")) {
  arg5[key10016] = require("module_16153")[key10016];
  continue;
}
for (const key10020 in require("module_16166")) {
  arg5[key10020] = require("module_16166")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16152.name + "@" + _modDef16152.version;
  globalThis.URL = _mod16153.URL;
  globalThis.URLSearchParams = _mod16166.URLSearchParams;
}