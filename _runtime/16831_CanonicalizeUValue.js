// _runtime/16831_CanonicalizeUValue.js
import _mod16825 from "metro/16825__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16825.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
