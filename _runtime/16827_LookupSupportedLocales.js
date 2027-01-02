// === Module 16827: LookupSupportedLocales ===

// Module 16827 (LookupSupportedLocales)
import _mod16839 from "module_16839" /* 16839 */;

const require = globalThis.__r;

require = arg1;
const dependencyMap = arg6;

export function match(arg0, arg1, arg2, algorithm) {
  closure_0 = arg2;
  const result = _mod16839.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  return require("ResolveLocale").ResolveLocale(arg1, result, { localeMatcher: str }, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_16840").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;