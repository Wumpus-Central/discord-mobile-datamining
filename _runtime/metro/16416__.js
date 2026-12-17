// === Module 16416: ? ===

// Module 16416
import _mod16400 from "module_16400" /* 16400 */;
import _mod16401 from "module_16401" /* 16401 */;
import _mod16417 from "module_16417" /* 16417 */;

let prop = _mod16400["__core-js_shared__"];
if (!prop) {
  prop = _mod16401("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16417) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;