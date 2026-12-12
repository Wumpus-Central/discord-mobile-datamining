// === Module 16216: CanonicalizeUValue ===

// Module 16216 (CanonicalizeUValue)
import _mod16210 from "module_16210" /* 16210 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16210.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}