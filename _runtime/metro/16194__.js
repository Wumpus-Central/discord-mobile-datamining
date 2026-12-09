// === Module 16194: ? ===

// Module 16194
import _mod16178 from "module_16178" /* 16178 */;
import _mod16179 from "module_16179" /* 16179 */;
import _mod16195 from "module_16195" /* 16195 */;

let prop = _mod16178["__core-js_shared__"];
if (!prop) {
  prop = _mod16179("__core-js_shared__", {});
}
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
let str2 = "global";
if (_mod16195) {
  str2 = "pure";
}
versions.push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;