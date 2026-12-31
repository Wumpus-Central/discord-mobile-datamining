// _runtime/16817_CanonicalizeUValue.js
import _mod16811 from "metro/16811__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16811.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
