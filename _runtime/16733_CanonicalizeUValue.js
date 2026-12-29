// === Module 16733: CanonicalizeUValue ===

// Module 16733 (CanonicalizeUValue)
import _mod16727 from "module_16727" /* 16727 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16727.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}