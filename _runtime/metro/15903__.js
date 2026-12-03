// === Module 15903: ? ===

// Module 15903
import _mod15887 from "module_15887" /* 15887 */;
import _mod15888 from "module_15888" /* 15888 */;
import _mod15904 from "module_15904" /* 15904 */;

let prop = _mod15887["__core-js_shared__"];
if (!prop) {
  prop = _mod15888("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod15904) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;