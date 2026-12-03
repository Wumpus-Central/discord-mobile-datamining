// === Module 15883: LookupSupportedLocales ===

// Module 15883 (LookupSupportedLocales)
import _mod15895 from "module_15895" /* 15895 */;

const require = globalThis.__r;

require = arg1;
const dependencyMap = arg6;

export function match(arg0, arg1, arg2, algorithm) {
  closure_0 = arg2;
  const result = _mod15895.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  return require("ResolveLocale").ResolveLocale(arg1, result, { localeMatcher: str }, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_15896").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;