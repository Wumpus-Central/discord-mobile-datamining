// === Module 16596: ? ===

// Module 16596
import _mod16580 from "module_16580" /* 16580 */;
import _mod16581 from "module_16581" /* 16581 */;
import _mod16597 from "module_16597" /* 16597 */;

let prop = _mod16580["__core-js_shared__"];
if (!prop) {
  prop = _mod16581("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16597) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;