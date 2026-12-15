// === Module 16296: CanonicalizeUValue ===

// Module 16296 (CanonicalizeUValue)
import _mod16290 from "module_16290" /* 16290 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16290.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}