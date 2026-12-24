// === Module 16739: ? ===

// Module 16739
import _mod16723 from "module_16723" /* 16723 */;
import _mod16724 from "module_16724" /* 16724 */;
import _mod16740 from "module_16740" /* 16740 */;

let prop = _mod16723["__core-js_shared__"];
if (!prop) {
  prop = _mod16724("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16740) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;