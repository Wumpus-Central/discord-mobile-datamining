// _runtime/metro/16883__.js
import _mod16867 from "16867__.js";
import _mod16868 from "16868__.js";
import _mod16884 from "16884__.js";

let prop = _mod16867["__core-js_shared__"];
if (!prop) {
  prop = _mod16868("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16884) {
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
