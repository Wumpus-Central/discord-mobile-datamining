// === Module 16656: setupURLPolyfill ===

// Module 16656 (setupURLPolyfill)
import _modDef16658 from "module_16658" /* 16658 */;
import _mod16659 from "module_16659" /* 16659 */;
import _mod16672 from "module_16672" /* 16672 */;
import get_ActivityIndicator from "module_16657" /* 16657 */;

const require = globalThis.__r;

for (const key10016 in require("module_16659")) {
  arg5[key10016] = require("module_16659")[key10016];
  continue;
}
for (const key10020 in require("module_16672")) {
  arg5[key10020] = require("module_16672")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16658.name + "@" + _modDef16658.version;
  globalThis.URL = _mod16659.URL;
  globalThis.URLSearchParams = _mod16672.URLSearchParams;
}