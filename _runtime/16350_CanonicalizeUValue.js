// _runtime/16350_CanonicalizeUValue.js
import _mod16344 from "metro/16344__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16344.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
