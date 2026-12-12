// _runtime/metro/16282__.js
import _mod16266 from "16266__.js";
import _mod16267 from "16267__.js";
import _mod16283 from "16283__.js";

let prop = _mod16266["__core-js_shared__"];
if (!prop) {
  prop = _mod16267("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16283) {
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
