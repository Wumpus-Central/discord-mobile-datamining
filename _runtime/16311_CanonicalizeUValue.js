// === Module 16311: CanonicalizeUValue ===

// Module 16311 (CanonicalizeUValue)
import _mod16305 from "module_16305" /* 16305 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16305.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}