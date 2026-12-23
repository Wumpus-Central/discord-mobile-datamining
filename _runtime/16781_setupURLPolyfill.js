// === Module 16781: setupURLPolyfill ===

// Module 16781 (setupURLPolyfill)
import _modDef16783 from "module_16783" /* 16783 */;
import _mod16784 from "module_16784" /* 16784 */;
import _mod16797 from "module_16797" /* 16797 */;
import get_ActivityIndicator from "module_16782" /* 16782 */;

const require = globalThis.__r;

for (const key10016 in require("module_16784")) {
  arg5[key10016] = require("module_16784")[key10016];
  continue;
}
for (const key10020 in require("module_16797")) {
  arg5[key10020] = require("module_16797")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16783.name + "@" + _modDef16783.version;
  globalThis.URL = _mod16784.URL;
  globalThis.URLSearchParams = _mod16797.URLSearchParams;
}