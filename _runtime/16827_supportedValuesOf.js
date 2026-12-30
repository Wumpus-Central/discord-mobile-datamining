// === Module 16827: supportedValuesOf ===

// Module 16827 (supportedValuesOf)
import _mod16828 from "module_16828" /* 16828 */;
import collations from "collations" /* 16830 */;
import _mod16832 from "module_16832" /* 16832 */;
import _mod16834 from "module_16834" /* 16834 */;
import _mod16836 from "module_16836" /* 16836 */;
import _mod16838 from "module_16838" /* 16838 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16828.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16832.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16834.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16836.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16838.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}