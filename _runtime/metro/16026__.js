// === Module 16026: ? ===

// Module 16026
import _mod16010 from "module_16010" /* 16010 */;
import _mod16011 from "module_16011" /* 16011 */;
import _mod16027 from "module_16027" /* 16027 */;

let prop = _mod16010["__core-js_shared__"];
if (!prop) {
  prop = _mod16011("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16027) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;