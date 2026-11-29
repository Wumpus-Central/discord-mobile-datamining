// === Module 15808: setupURLPolyfill ===

// Module 15808 (setupURLPolyfill)
import _modDef15810 from "module_15810" /* 15810 */;
import _mod15811 from "module_15811" /* 15811 */;
import _mod15824 from "module_15824" /* 15824 */;
import get_ActivityIndicator from "module_15809" /* 15809 */;

const require = globalThis.__r;

for (const key10016 in require("module_15811")) {
  arg5[key10016] = require("module_15811")[key10016];
  continue;
}
for (const key10020 in require("module_15824")) {
  arg5[key10020] = require("module_15824")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef15810.name + "@" + _modDef15810.version;
  globalThis.URL = _mod15811.URL;
  globalThis.URLSearchParams = _mod15824.URLSearchParams;
}