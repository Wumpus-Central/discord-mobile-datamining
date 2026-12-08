// _runtime/metro/16167__.js
import _mod16151 from "16151__.js";
import _mod16152 from "16152__.js";
import _mod16168 from "16168__.js";

let prop = _mod16151["__core-js_shared__"];
if (!prop) {
  prop = _mod16152("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16168) {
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
