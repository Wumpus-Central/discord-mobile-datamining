// _runtime/16530_CanonicalizeUValue.js
import _mod16524 from "metro/16524__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16524.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
