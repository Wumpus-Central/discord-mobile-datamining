// _runtime/16170_CanonicalizeUValue.js
import _mod16164 from "metro/16164__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16164.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
