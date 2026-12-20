// === Module 16599: ? ===

// Module 16599
import _mod16583 from "module_16583" /* 16583 */;
import _mod16584 from "module_16584" /* 16584 */;
import _mod16600 from "module_16600" /* 16600 */;

let prop = _mod16583["__core-js_shared__"];
if (!prop) {
  prop = _mod16584("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16600) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;