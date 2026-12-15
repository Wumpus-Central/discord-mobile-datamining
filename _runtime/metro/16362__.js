// === Module 16362: ? ===

// Module 16362
import _mod16346 from "module_16346" /* 16346 */;
import _mod16347 from "module_16347" /* 16347 */;
import _mod16363 from "module_16363" /* 16363 */;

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
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;