// === Module 16682: CanonicalizeUValue ===

// Module 16682 (CanonicalizeUValue)
import _mod16676 from "module_16676" /* 16676 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16676.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}