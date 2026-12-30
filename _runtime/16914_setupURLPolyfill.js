// _runtime/16914_setupURLPolyfill.js
import _modDef16916 from "metro/16916__.js";
import _mod16917 from "metro/16917__.js";
import _mod16930 from "metro/16930__.js";
import get_ActivityIndicator from "metro/16915__.js";

const require = globalThis.__r;

for (const key10016 in require("metro/16917__.js")) {
  arg5[key10016] = require("metro/16917__.js")[key10016];
  continue;
}
for (const key10020 in require("metro/16930__.js")) {
  arg5[key10020] = require("metro/16930__.js")[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16916.name + "@" + _modDef16916.version;
  globalThis.URL = _mod16917.URL;
  globalThis.URLSearchParams = _mod16930.URLSearchParams;
}
