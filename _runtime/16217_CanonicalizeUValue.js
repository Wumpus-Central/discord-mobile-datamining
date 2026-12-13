// === Module 16217: CanonicalizeUValue ===

// Module 16217 (CanonicalizeUValue)
import _mod16211 from "module_16211" /* 16211 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16211.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}