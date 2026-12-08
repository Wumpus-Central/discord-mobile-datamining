// _runtime/16101_CanonicalizeUValue.js
import _mod16095 from "metro/16095__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16095.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
