// === Module 15690: CanonicalizeUValue ===

// Module 15690 (CanonicalizeUValue)
import _mod15684 from "module_15684" /* 15684 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15684.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}