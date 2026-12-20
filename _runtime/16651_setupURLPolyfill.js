// _runtime/16651_setupURLPolyfill.js
import _modDef16653 from "metro/16653__.js";
import _mod16654 from "metro/16654__.js";
import _mod16667 from "metro/16667__.js";
import get_ActivityIndicator from "metro/16652__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16654__.js")) {
  arg5[key10016] = require("metro/16654__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16667__.js")) {
  arg5[key10020] = require("metro/16667__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16653.name + "@" + _modDef16653.version;
  globalThis.URL = _mod16654.URL;
  globalThis.URLSearchParams = _mod16667.URLSearchParams;
}
