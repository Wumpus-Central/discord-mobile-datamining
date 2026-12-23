// _runtime/metro/16727__.js
import _mod16711 from "16711__.js";
import _mod16712 from "16712__.js";
import _mod16728 from "16728__.js";

let prop = _mod16711["__core-js_shared__"];
if (!prop) {
  prop = _mod16712("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16728) {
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
