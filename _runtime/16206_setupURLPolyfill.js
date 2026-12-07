// === Module 16206: setupURLPolyfill ===

// Module 16206 (setupURLPolyfill)
import _modDef16208 from "module_16208" /* 16208 */;
import _mod16209 from "module_16209" /* 16209 */;
import _mod16222 from "module_16222" /* 16222 */;
import get_ActivityIndicator from "module_16207" /* 16207 */;

const require = globalThis.__r;

for (const key10016 in require("module_16209")) {
  arg5[key10016] = require("module_16209")[key10016];
  continue;
}
for (const key10020 in require("module_16222")) {
  arg5[key10020] = require("module_16222")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16208.name + "@" + _modDef16208.version;
  globalThis.URL = _mod16209.URL;
  globalThis.URLSearchParams = _mod16222.URLSearchParams;
}