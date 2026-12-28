// === Module 16748: ? ===

// Module 16748
import _mod16732 from "module_16732" /* 16732 */;
import _mod16733 from "module_16733" /* 16733 */;
import _mod16749 from "module_16749" /* 16749 */;

let prop = _mod16732["__core-js_shared__"];
if (!prop) {
  prop = _mod16733("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16749) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;