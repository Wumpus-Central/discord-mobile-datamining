// _runtime/15892_CanonicalizeUValue.js
import _mod15886 from "metro/15886__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15886.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
