// === Module 15837: CanonicalizeUValue ===

// Module 15837 (CanonicalizeUValue)
import _mod15831 from "module_15831" /* 15831 */;

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15831.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}