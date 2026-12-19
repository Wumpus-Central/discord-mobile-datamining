// _runtime/16648_setupURLPolyfill.js
import _modDef16650 from "metro/16650__.js";
import _mod16651 from "metro/16651__.js";
import _mod16664 from "metro/16664__.js";
import get_ActivityIndicator from "metro/16649__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16651__.js")) {
  arg5[key10016] = require("metro/16651__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16664__.js")) {
  arg5[key10020] = require("metro/16664__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16650.name + "@" + _modDef16650.version;
  globalThis.URL = _mod16651.URL;
  globalThis.URLSearchParams = _mod16664.URLSearchParams;
}
