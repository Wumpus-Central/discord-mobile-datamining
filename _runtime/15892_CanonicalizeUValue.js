// === Module 15892: CanonicalizeUValue ===

// Module 15892 (CanonicalizeUValue)
import _mod15886 from "module_15886" /* 15886 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15886.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}