// === Module 16188: CanonicalizeUValue ===

// Module 16188 (CanonicalizeUValue)
import _mod16182 from "module_16182" /* 16182 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16182.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}