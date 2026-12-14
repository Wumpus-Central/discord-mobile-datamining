// === Module 16220: CanonicalizeUValue ===

// Module 16220 (CanonicalizeUValue)
import _mod16214 from "module_16214" /* 16214 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16214.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}