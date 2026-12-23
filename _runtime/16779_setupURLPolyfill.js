// === Module 16779: setupURLPolyfill ===

// Module 16779 (setupURLPolyfill)
import _modDef16781 from "module_16781" /* 16781 */;
import _mod16782 from "module_16782" /* 16782 */;
import _mod16795 from "module_16795" /* 16795 */;
import get_ActivityIndicator from "module_16780" /* 16780 */;

const require = globalThis.__r;

for (const key10016 in require("module_16782")) {
  arg5[key10016] = require("module_16782")[key10016];
  continue;
}
for (const key10020 in require("module_16795")) {
  arg5[key10020] = require("module_16795")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16781.name + "@" + _modDef16781.version;
  globalThis.URL = _mod16782.URL;
  globalThis.URLSearchParams = _mod16795.URLSearchParams;
}