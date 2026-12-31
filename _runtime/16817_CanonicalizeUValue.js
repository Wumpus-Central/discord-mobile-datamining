// === Module 16817: CanonicalizeUValue ===

// Module 16817 (CanonicalizeUValue)
import _mod16811 from "module_16811" /* 16811 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16811.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}