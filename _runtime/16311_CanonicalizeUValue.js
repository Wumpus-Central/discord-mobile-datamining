// _runtime/16311_CanonicalizeUValue.js
import _mod16305 from "metro/16305__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16305.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
