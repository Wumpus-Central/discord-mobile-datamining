// === Module 16539: ? ===

// Module 16539
import _mod16523 from "module_16523" /* 16523 */;
import _mod16524 from "module_16524" /* 16524 */;
import _mod16540 from "module_16540" /* 16540 */;

let prop = _mod16523["__core-js_shared__"];
if (!prop) {
  prop = _mod16524("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16540) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;