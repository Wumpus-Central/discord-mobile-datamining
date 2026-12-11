// === Module 16254: ? ===

// Module 16254
import _mod16238 from "module_16238" /* 16238 */;
import _mod16239 from "module_16239" /* 16239 */;
import _mod16255 from "module_16255" /* 16255 */;

let prop = _mod16238["__core-js_shared__"];
if (!prop) {
  prop = _mod16239("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16255) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;