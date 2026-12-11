// === Module 16288: setupURLPolyfill ===

// Module 16288 (setupURLPolyfill)
import _modDef16290 from "module_16290" /* 16290 */;
import _mod16291 from "module_16291" /* 16291 */;
import _mod16304 from "module_16304" /* 16304 */;
import get_ActivityIndicator from "module_16289" /* 16289 */;

const require = globalThis.__r;

for (const key10016 in require("module_16291")) {
  arg5[key10016] = require("module_16291")[key10016];
  continue;
}
for (const key10020 in require("module_16304")) {
  arg5[key10020] = require("module_16304")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16290.name + "@" + _modDef16290.version;
  globalThis.URL = _mod16291.URL;
  globalThis.URLSearchParams = _mod16304.URLSearchParams;
}