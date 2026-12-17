// === Module 16350: CanonicalizeUValue ===

// Module 16350 (CanonicalizeUValue)
import _mod16344 from "module_16344" /* 16344 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16344.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}