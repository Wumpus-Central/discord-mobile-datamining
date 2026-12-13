// _runtime/16217_CanonicalizeUValue.js
import _mod16211 from "metro/16211__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16211.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
