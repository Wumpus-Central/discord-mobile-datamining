// === Module 15955: setupURLPolyfill ===

// Module 15955 (setupURLPolyfill)
import _modDef15957 from "module_15957" /* 15957 */;
import _mod15958 from "module_15958" /* 15958 */;
import _mod15971 from "module_15971" /* 15971 */;
import get_ActivityIndicator from "module_15956" /* 15956 */;

const require = globalThis.__r;

for (const key10016 in require("module_15958")) {
  arg5[key10016] = require("module_15958")[key10016];
  continue;
}
for (const key10020 in require("module_15971")) {
  arg5[key10020] = require("module_15971")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef15957.name + "@" + _modDef15957.version;
  globalThis.URL = _mod15958.URL;
  globalThis.URLSearchParams = _mod15971.URLSearchParams;
}