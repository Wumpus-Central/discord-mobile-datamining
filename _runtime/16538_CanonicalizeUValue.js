// === Module 16538: CanonicalizeUValue ===

// Module 16538 (CanonicalizeUValue)
import _mod16532 from "module_16532" /* 16532 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16532.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}