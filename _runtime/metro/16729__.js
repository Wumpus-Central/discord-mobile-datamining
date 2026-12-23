// _runtime/metro/16729__.js
import _mod16713 from "16713__.js";
import _mod16714 from "16714__.js";
import _mod16730 from "16730__.js";

let prop = _mod16713["__core-js_shared__"];
if (!prop) {
  prop = _mod16714("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16730) {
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
