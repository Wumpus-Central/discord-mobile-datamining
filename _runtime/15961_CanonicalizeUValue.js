// === Module 15961: CanonicalizeUValue ===

// Module 15961 (CanonicalizeUValue)
import _mod15955 from "module_15955" /* 15955 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15955.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}