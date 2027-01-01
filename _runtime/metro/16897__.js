// _runtime/metro/16897__.js
import _mod16881 from "16881__.js";
import _mod16882 from "16882__.js";
import _mod16898 from "16898__.js";

let prop = _mod16881["__core-js_shared__"];
if (!prop) {
  prop = _mod16882("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16898) {
  str2 = "pure";
}
versions.push({
  version: "3.41.0",
  mode: str2,
  copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)",
  license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE",
  source: "https://github.com/zloirock/core-js",
});

export default prop;
