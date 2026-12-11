// === Module 16170: CanonicalizeUValue ===

// Module 16170 (CanonicalizeUValue)
import _mod16164 from "module_16164" /* 16164 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16164.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}