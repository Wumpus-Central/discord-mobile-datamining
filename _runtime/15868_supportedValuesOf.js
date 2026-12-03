// === Module 15868: supportedValuesOf ===

// Module 15868 (supportedValuesOf)
import _mod15869 from "module_15869" /* 15869 */;
import collations from "collations" /* 15871 */;
import _mod15873 from "module_15873" /* 15873 */;
import _mod15875 from "module_15875" /* 15875 */;
import _mod15877 from "module_15877" /* 15877 */;
import _mod15879 from "module_15879" /* 15879 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15869.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15873.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15875.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod15877.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod15879.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}