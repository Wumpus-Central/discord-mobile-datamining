// === Module 16740: ? ===

// Module 16740
import _mod16724 from "module_16724" /* 16724 */;
import _mod16725 from "module_16725" /* 16725 */;
import _mod16741 from "module_16741" /* 16741 */;

let prop = _mod16724["__core-js_shared__"];
if (!prop) {
  prop = _mod16725("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16741) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;