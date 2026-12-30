// _runtime/16796_CanonicalizeUValue.js
import _mod16790 from "metro/16790__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16790.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
