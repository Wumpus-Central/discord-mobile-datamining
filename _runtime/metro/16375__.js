// === Module 16375: ? ===

// Module 16375
import _mod16359 from "module_16359" /* 16359 */;
import _mod16360 from "module_16360" /* 16360 */;
import _mod16376 from "module_16376" /* 16376 */;

let prop = _mod16359["__core-js_shared__"];
if (!prop) {
  prop = _mod16360("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16376) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;