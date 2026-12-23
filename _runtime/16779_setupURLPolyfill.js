// _runtime/16779_setupURLPolyfill.js
import _modDef16781 from "metro/16781__.js";
import _mod16782 from "metro/16782__.js";
import _mod16795 from "metro/16795__.js";
import get_ActivityIndicator from "metro/16780__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16782__.js")) {
  arg5[key10016] = require("metro/16782__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16795__.js")) {
  arg5[key10020] = require("metro/16795__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16781.name + "@" + _modDef16781.version;
  globalThis.URL = _mod16782.URL;
  globalThis.URLSearchParams = _mod16795.URLSearchParams;
}
