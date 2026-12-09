// === Module 16128: CanonicalizeUValue ===

// Module 16128 (CanonicalizeUValue)
import _mod16122 from "module_16122" /* 16122 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16122.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}