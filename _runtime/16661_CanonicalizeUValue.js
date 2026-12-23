// === Module 16661: CanonicalizeUValue ===

// Module 16661 (CanonicalizeUValue)
import _mod16655 from "module_16655" /* 16655 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16655.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}