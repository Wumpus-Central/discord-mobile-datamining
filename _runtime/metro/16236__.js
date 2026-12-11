// _runtime/metro/16236__.js
import _mod16220 from "16220__.js";
import _mod16221 from "16221__.js";
import _mod16237 from "16237__.js";

let prop = _mod16220["__core-js_shared__"];
if (!prop) {
  prop = _mod16221("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16237) {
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
