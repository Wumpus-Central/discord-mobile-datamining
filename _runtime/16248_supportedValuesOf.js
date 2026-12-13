// === Module 16248: supportedValuesOf ===

// Module 16248 (supportedValuesOf)
import _mod16249 from "module_16249" /* 16249 */;
import collations from "collations" /* 16251 */;
import _mod16253 from "module_16253" /* 16253 */;
import _mod16255 from "module_16255" /* 16255 */;
import _mod16257 from "module_16257" /* 16257 */;
import _mod16259 from "module_16259" /* 16259 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16249.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16253.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16255.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16257.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16259.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}