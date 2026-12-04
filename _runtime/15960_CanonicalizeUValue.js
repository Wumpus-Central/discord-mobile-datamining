// _runtime/15960_CanonicalizeUValue.js
import _mod15954 from "metro/15954__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod15954.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
