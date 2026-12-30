// === Module 16862: ? ===

// Module 16862
import _mod16846 from "module_16846" /* 16846 */;
import _mod16847 from "module_16847" /* 16847 */;
import _mod16863 from "module_16863" /* 16863 */;

let prop = _mod16846["__core-js_shared__"];
if (!prop) {
  prop = _mod16847("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16863) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;