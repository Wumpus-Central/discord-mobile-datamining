// === Module 16822: LookupSupportedLocales ===

// Module 16822 (LookupSupportedLocales)
import _mod16834 from "module_16834" /* 16834 */;

const require = globalThis.__r;

require = arg1;
const dependencyMap = arg6;

export function match(arg0, arg1, arg2, algorithm) {
  closure_0 = arg2;
  const result = _mod16834.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  return require("ResolveLocale").ResolveLocale(arg1, result, { localeMatcher: str }, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_16835").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;