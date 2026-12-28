// _runtime/16682_CanonicalizeUValue.js
import _mod16676 from "metro/16676__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16676.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
