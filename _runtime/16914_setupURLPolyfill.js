// === Module 16914: setupURLPolyfill ===

// Module 16914 (setupURLPolyfill)
import _modDef16916 from "module_16916" /* 16916 */;
import _mod16917 from "module_16917" /* 16917 */;
import _mod16930 from "module_16930" /* 16930 */;
import get_ActivityIndicator from "module_16915" /* 16915 */;

const require = globalThis.__r;

for (const key10016 in require("module_16917")) {
  arg5[key10016] = require("module_16917")[key10016];
  continue;
}
for (const key10020 in require("module_16930")) {
  arg5[key10020] = require("module_16930")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16916.name + "@" + _modDef16916.version;
  globalThis.URL = _mod16917.URL;
  globalThis.URLSearchParams = _mod16930.URLSearchParams;
}