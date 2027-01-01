// === Module 16831: CanonicalizeUValue ===

// Module 16831 (CanonicalizeUValue)
import _mod16825 from "module_16825" /* 16825 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16825.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}