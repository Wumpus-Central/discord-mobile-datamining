// === Module 16088: CanonicalizeUValue ===

// Module 16088 (CanonicalizeUValue)
import _mod16082 from "module_16082" /* 16082 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16082.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}