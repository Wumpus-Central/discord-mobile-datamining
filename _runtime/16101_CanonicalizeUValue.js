// === Module 16101: CanonicalizeUValue ===

// Module 16101 (CanonicalizeUValue)
import _mod16095 from "module_16095" /* 16095 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16095.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}