// _runtime/16473_CanonicalizeUValue.js
import _mod16467 from "metro/16467__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16467.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
