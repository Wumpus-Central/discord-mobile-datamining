// === Module 16338: setupURLPolyfill ===

// Module 16338 (setupURLPolyfill)
import _modDef16340 from "module_16340" /* 16340 */;
import _mod16341 from "module_16341" /* 16341 */;
import _mod16354 from "module_16354" /* 16354 */;
import get_ActivityIndicator from "module_16339" /* 16339 */;

const require = globalThis.__r;

for (const key10016 in require("module_16341")) {
  arg5[key10016] = require("module_16341")[key10016];
  continue;
}
for (const key10020 in require("module_16354")) {
  arg5[key10020] = require("module_16354")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16340.name + "@" + _modDef16340.version;
  globalThis.URL = _mod16341.URL;
  globalThis.URLSearchParams = _mod16354.URLSearchParams;
}