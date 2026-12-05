// === Module 16032: CanonicalizeUValue ===

// Module 16032 (CanonicalizeUValue)
import _mod16026 from "module_16026" /* 16026 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16026.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}