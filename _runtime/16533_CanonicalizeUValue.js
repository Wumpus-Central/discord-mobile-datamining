// === Module 16533: CanonicalizeUValue ===

// Module 16533 (CanonicalizeUValue)
import _mod16527 from "module_16527" /* 16527 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16527.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}