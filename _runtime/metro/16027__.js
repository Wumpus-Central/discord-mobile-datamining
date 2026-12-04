// _runtime/metro/16027__.js
import _mod16011 from "16011__.js";
import _mod16012 from "16012__.js";
import _mod16028 from "16028__.js";

let prop = _mod16011["__core-js_shared__"];
if (!prop) {
  prop = _mod16012("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16028) {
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
