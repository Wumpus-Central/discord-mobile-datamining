// === Module 16504: supportedValuesOf ===

// Module 16504 (supportedValuesOf)
import _mod16505 from "module_16505" /* 16505 */;
import collations from "collations" /* 16507 */;
import _mod16509 from "module_16509" /* 16509 */;
import _mod16511 from "module_16511" /* 16511 */;
import _mod16513 from "module_16513" /* 16513 */;
import _mod16515 from "module_16515" /* 16515 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16505.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16509.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16511.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16513.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16515.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}