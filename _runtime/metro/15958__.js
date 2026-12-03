// _runtime/metro/15958__.js
import _mod15942 from "15942__.js";
import _mod15943 from "15943__.js";
import _mod15959 from "15959__.js";

let prop = _mod15942["__core-js_shared__"];
if (!prop) {
  prop = _mod15943("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod15959) {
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
