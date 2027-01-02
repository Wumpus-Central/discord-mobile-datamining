// === Module 16902: ? ===

// Module 16902
import _mod16886 from "module_16886" /* 16886 */;
import _mod16887 from "module_16887" /* 16887 */;
import _mod16903 from "module_16903" /* 16903 */;

let prop = _mod16886["__core-js_shared__"];
if (!prop) {
  prop = _mod16887("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16903) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;