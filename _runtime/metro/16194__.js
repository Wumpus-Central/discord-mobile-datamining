// _runtime/metro/16194__.js
import _mod16178 from "16178__.js";
import _mod16179 from "16179__.js";
import _mod16195 from "16195__.js";

let prop = _mod16178["__core-js_shared__"];
if (!prop) {
  prop = _mod16179("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16195) {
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
