// === Module 16674: CanonicalizeUValue ===

// Module 16674 (CanonicalizeUValue)
import _mod16668 from "module_16668" /* 16668 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16668.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}