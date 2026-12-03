// === Module 15923: supportedValuesOf ===

// Module 15923 (supportedValuesOf)
import _mod15924 from "module_15924" /* 15924 */;
import collations from "collations" /* 15926 */;
import _mod15928 from "module_15928" /* 15928 */;
import _mod15930 from "module_15930" /* 15930 */;
import _mod15932 from "module_15932" /* 15932 */;
import _mod15934 from "module_15934" /* 15934 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15924.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15928.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15930.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod15932.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod15934.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}