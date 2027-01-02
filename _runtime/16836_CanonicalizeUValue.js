// === Module 16836: CanonicalizeUValue ===

// Module 16836 (CanonicalizeUValue)
import _mod16830 from "module_16830" /* 16830 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16830.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}