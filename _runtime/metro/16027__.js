// === Module 16027: ? ===

// Module 16027
import _mod16011 from "module_16011" /* 16011 */;
import _mod16012 from "module_16012" /* 16012 */;
import _mod16028 from "module_16028" /* 16028 */;

let prop = _mod16011["__core-js_shared__"];
if (!prop) {
  prop = _mod16012("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16028) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;