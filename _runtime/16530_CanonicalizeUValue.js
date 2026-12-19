// === Module 16530: CanonicalizeUValue ===

// Module 16530 (CanonicalizeUValue)
import _mod16524 from "module_16524" /* 16524 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16524.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}