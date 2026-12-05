// _runtime/16032_CanonicalizeUValue.js
import _mod16026 from "metro/16026__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16026.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
