// _runtime/16538_CanonicalizeUValue.js
import _mod16532 from "metro/16532__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16532.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
