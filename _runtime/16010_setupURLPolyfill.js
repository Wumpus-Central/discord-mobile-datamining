// === Module 16010: setupURLPolyfill ===

// Module 16010 (setupURLPolyfill)
import _modDef16012 from "module_16012" /* 16012 */;
import _mod16013 from "module_16013" /* 16013 */;
import _mod16026 from "module_16026" /* 16026 */;
import get_ActivityIndicator from "module_16011" /* 16011 */;

const require = globalThis.__r;

for (const key10016 in require("module_16013")) {
  arg5[key10016] = require("module_16013")[key10016];
  continue;
}
for (const key10020 in require("module_16026")) {
  arg5[key10020] = require("module_16026")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16012.name + "@" + _modDef16012.version;
  globalThis.URL = _mod16013.URL;
  globalThis.URLSearchParams = _mod16026.URLSearchParams;
}