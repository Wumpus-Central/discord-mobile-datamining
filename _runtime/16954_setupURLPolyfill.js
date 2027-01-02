// === Module 16954: setupURLPolyfill ===

// Module 16954 (setupURLPolyfill)
import _modDef16956 from "module_16956" /* 16956 */;
import _mod16957 from "module_16957" /* 16957 */;
import _mod16970 from "module_16970" /* 16970 */;
import get_ActivityIndicator from "module_16955" /* 16955 */;

const require = globalThis.__r;

for (const key10016 in require("module_16957")) {
  arg5[key10016] = require("module_16957")[key10016];
  continue;
}
for (const key10020 in require("module_16970")) {
  arg5[key10020] = require("module_16970")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16956.name + "@" + _modDef16956.version;
  globalThis.URL = _mod16957.URL;
  globalThis.URLSearchParams = _mod16970.URLSearchParams;
}