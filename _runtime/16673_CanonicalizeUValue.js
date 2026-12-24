// === Module 16673: CanonicalizeUValue ===

// Module 16673 (CanonicalizeUValue)
import _mod16667 from "module_16667" /* 16667 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16667.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}