// _runtime/16673_CanonicalizeUValue.js
import _mod16667 from "metro/16667__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16667.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
