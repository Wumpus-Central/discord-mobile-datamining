// === Module 16283: ? ===

// Module 16283
import _mod16267 from "module_16267" /* 16267 */;
import _mod16268 from "module_16268" /* 16268 */;
import _mod16284 from "module_16284" /* 16284 */;

let prop = _mod16267["__core-js_shared__"];
if (!prop) {
  prop = _mod16268("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16284) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;