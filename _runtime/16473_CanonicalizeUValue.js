// === Module 16473: CanonicalizeUValue ===

// Module 16473 (CanonicalizeUValue)
import _mod16467 from "module_16467" /* 16467 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16467.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}