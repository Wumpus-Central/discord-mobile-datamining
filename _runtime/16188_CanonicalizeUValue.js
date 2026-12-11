// _runtime/16188_CanonicalizeUValue.js
import _mod16182 from "metro/16182__.js";

require = arg1;
const dependencyMap = arg6;

export function CanonicalizeUValue(formatted, str) {
  formatted = str.toLowerCase();
  _mod16182.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
