// _runtime/16733_CanonicalizeUValue.js
import _mod16727 from "metro/16727__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16727.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
