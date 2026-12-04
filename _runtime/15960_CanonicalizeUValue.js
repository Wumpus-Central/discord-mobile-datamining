// === Module 15960: CanonicalizeUValue ===

// Module 15960 (CanonicalizeUValue)
import _mod15954 from "module_15954" /* 15954 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15954.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}