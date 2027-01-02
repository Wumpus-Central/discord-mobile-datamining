// _runtime/metro/16902__.js
import _mod16886 from "16886__.js";
import _mod16887 from "16887__.js";
import _mod16903 from "16903__.js";

let prop = _mod16886["__core-js_shared__"];
if (!prop) {
  prop = _mod16887("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16903) {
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
