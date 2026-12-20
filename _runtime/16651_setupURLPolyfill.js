// === Module 16651: setupURLPolyfill ===

// Module 16651 (setupURLPolyfill)
import _modDef16653 from "module_16653" /* 16653 */;
import _mod16654 from "module_16654" /* 16654 */;
import _mod16667 from "module_16667" /* 16667 */;
import get_ActivityIndicator from "module_16652" /* 16652 */;

const require = globalThis.__r;

for (const key10016 in require("module_16654")) {
  arg5[key10016] = require("module_16654")[key10016];
  continue;
}
for (const key10020 in require("module_16667")) {
  arg5[key10020] = require("module_16667")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16653.name + "@" + _modDef16653.version;
  globalThis.URL = _mod16654.URL;
  globalThis.URLSearchParams = _mod16667.URLSearchParams;
}