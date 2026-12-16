// _runtime/16427_setupURLPolyfill.js
import _modDef16429 from "metro/16429__.js";
import _mod16430 from "metro/16430__.js";
import _mod16443 from "metro/16443__.js";
import get_ActivityIndicator from "metro/16428__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16430__.js")) {
  arg5[key10016] = require("metro/16430__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16443__.js")) {
  arg5[key10020] = require("metro/16443__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16429.name + "@" + _modDef16429.version;
  globalThis.URL = _mod16430.URL;
  globalThis.URLSearchParams = _mod16443.URLSearchParams;
}
