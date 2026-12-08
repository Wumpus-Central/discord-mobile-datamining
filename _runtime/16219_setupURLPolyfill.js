// === Module 16219: setupURLPolyfill ===

// Module 16219 (setupURLPolyfill)
import _modDef16221 from "module_16221" /* 16221 */;
import _mod16222 from "module_16222" /* 16222 */;
import _mod16235 from "module_16235" /* 16235 */;
import get_ActivityIndicator from "module_16220" /* 16220 */;

const require = globalThis.__r;

for (const key10016 in require("module_16222")) {
  arg5[key10016] = require("module_16222")[key10016];
  continue;
}
for (const key10020 in require("module_16235")) {
  arg5[key10020] = require("module_16235")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16221.name + "@" + _modDef16221.version;
  globalThis.URL = _mod16222.URL;
  globalThis.URLSearchParams = _mod16235.URLSearchParams;
}