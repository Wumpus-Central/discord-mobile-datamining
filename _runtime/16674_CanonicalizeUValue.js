// _runtime/16674_CanonicalizeUValue.js
import _mod16668 from "metro/16668__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16668.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
