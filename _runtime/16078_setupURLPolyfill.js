// === Module 16078: setupURLPolyfill ===

// Module 16078 (setupURLPolyfill)
import _modDef16080 from "module_16080" /* 16080 */;
import _mod16081 from "module_16081" /* 16081 */;
import _mod16094 from "module_16094" /* 16094 */;
import get_ActivityIndicator from "module_16079" /* 16079 */;

const require = globalThis.__r;

for (const key10016 in require("module_16081")) {
  arg5[key10016] = require("module_16081")[key10016];
  continue;
}
for (const key10020 in require("module_16094")) {
  arg5[key10020] = require("module_16094")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16080.name + "@" + _modDef16080.version;
  globalThis.URL = _mod16081.URL;
  globalThis.URLSearchParams = _mod16094.URLSearchParams;
}