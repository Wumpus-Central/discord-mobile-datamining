// === Module 16796: CanonicalizeUValue ===

// Module 16796 (CanonicalizeUValue)
import _mod16790 from "module_16790" /* 16790 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16790.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}