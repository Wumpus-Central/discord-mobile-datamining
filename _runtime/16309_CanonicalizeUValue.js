// === Module 16309: CanonicalizeUValue ===

// Module 16309 (CanonicalizeUValue)
import _mod16303 from "module_16303" /* 16303 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16303.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}