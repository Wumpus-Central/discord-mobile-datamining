// === Module 16246: setupURLPolyfill ===

// Module 16246 (setupURLPolyfill)
import _modDef16248 from "module_16248" /* 16248 */;
import _mod16249 from "module_16249" /* 16249 */;
import _mod16262 from "module_16262" /* 16262 */;
import get_ActivityIndicator from "module_16247" /* 16247 */;

const require = globalThis.__r;

for (const key10016 in require("module_16249")) {
  arg5[key10016] = require("module_16249")[key10016];
  continue;
}
for (const key10020 in require("module_16262")) {
  arg5[key10020] = require("module_16262")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16248.name + "@" + _modDef16248.version;
  globalThis.URL = _mod16249.URL;
  globalThis.URLSearchParams = _mod16262.URLSearchParams;
}