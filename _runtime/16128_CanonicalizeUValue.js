// _runtime/16128_CanonicalizeUValue.js
import _mod16122 from "metro/16122__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16122.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
