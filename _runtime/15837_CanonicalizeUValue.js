// _runtime/15837_CanonicalizeUValue.js
import _mod15831 from "metro/15831__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15831.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
