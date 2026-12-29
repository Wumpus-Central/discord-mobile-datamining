// === Module 16851: setupURLPolyfill ===

// Module 16851 (setupURLPolyfill)
import _modDef16853 from "module_16853" /* 16853 */;
import _mod16854 from "module_16854" /* 16854 */;
import _mod16867 from "module_16867" /* 16867 */;
import get_ActivityIndicator from "module_16852" /* 16852 */;

const require = globalThis.__r;

for (const key10016 in require("module_16854")) {
  arg5[key10016] = require("module_16854")[key10016];
  continue;
}
for (const key10020 in require("module_16867")) {
  arg5[key10020] = require("module_16867")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16853.name + "@" + _modDef16853.version;
  globalThis.URL = _mod16854.URL;
  globalThis.URLSearchParams = _mod16867.URLSearchParams;
}