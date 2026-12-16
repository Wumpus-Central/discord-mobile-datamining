// _runtime/16309_CanonicalizeUValue.js
import _mod16303 from "metro/16303__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16303.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
