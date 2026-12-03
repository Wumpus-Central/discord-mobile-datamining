// === Module 15828: LookupSupportedLocales ===

// Module 15828 (LookupSupportedLocales)
import _mod15840 from "module_15840" /* 15840 */;

const require = globalThis.__r;

require = arg1;
const dependencyMap = arg6;

export function match(arg0, arg1, arg2, algorithm) {
  closure_0 = arg2;
  const result = _mod15840.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  return require("ResolveLocale").ResolveLocale(arg1, result, { localeMatcher: str }, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_15841").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;