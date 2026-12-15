// _runtime/16296_CanonicalizeUValue.js
import _mod16290 from "metro/16290__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16290.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
