// _runtime/metro/16362__.js
import _mod16346 from "16346__.js";
import _mod16347 from "16347__.js";
import _mod16363 from "16363__.js";

let prop = _mod16346["__core-js_shared__"];
if (!prop) {
  prop = _mod16347("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16363) {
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
