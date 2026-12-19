// === Module 16648: setupURLPolyfill ===

// Module 16648 (setupURLPolyfill)
import _modDef16650 from "module_16650" /* 16650 */;
import _mod16651 from "module_16651" /* 16651 */;
import _mod16664 from "module_16664" /* 16664 */;
import get_ActivityIndicator from "module_16649" /* 16649 */;

const require = globalThis.__r;

for (const key10016 in require("module_16651")) {
  arg5[key10016] = require("module_16651")[key10016];
  continue;
}
for (const key10020 in require("module_16664")) {
  arg5[key10020] = require("module_16664")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16650.name + "@" + _modDef16650.version;
  globalThis.URL = _mod16651.URL;
  globalThis.URLSearchParams = _mod16664.URLSearchParams;
}