// === Module 16341: LookupSupportedLocales ===

// Module 16341 (LookupSupportedLocales)
import _mod16353 from "module_16353" /* 16353 */;

const require = globalThis.__r;

require = arg1;
const dependencyMap = arg6;

export function match(arg0, arg1, arg2, algorithm) {
  closure_0 = arg2;
  const result = _mod16353.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  return require("ResolveLocale").ResolveLocale(arg1, result, { localeMatcher: str }, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_16354").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;