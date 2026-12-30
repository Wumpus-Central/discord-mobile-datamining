// _runtime/metro/16862__.js
import _mod16846 from "16846__.js";
import _mod16847 from "16847__.js";
import _mod16863 from "16863__.js";

let prop = _mod16846["__core-js_shared__"];
if (!prop) {
  prop = _mod16847("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16863) {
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
