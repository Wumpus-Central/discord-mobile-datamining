// === Module 16663: CanonicalizeUValue ===

// Module 16663 (CanonicalizeUValue)
import _mod16657 from "module_16657" /* 16657 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16657.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}