// === Module 16287: LookupSupportedLocales ===

// Module 16287 (LookupSupportedLocales)
import _mod16299 from "module_16299" /* 16299 */;

const require = globalThis.__r;

require = arg1;
const dependencyMap = arg6;

export function match(arg0, arg1, arg2, algorithm) {
  closure_0 = arg2;
  const result = _mod16299.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  return require("ResolveLocale").ResolveLocale(arg1, result, { localeMatcher: str }, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_16300").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;