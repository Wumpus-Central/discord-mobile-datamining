// === Module 16561: supportedValuesOf ===

// Module 16561 (supportedValuesOf)
import _mod16562 from "module_16562" /* 16562 */;
import collations from "collations" /* 16564 */;
import _mod16566 from "module_16566" /* 16566 */;
import _mod16568 from "module_16568" /* 16568 */;
import _mod16570 from "module_16570" /* 16570 */;
import _mod16572 from "module_16572" /* 16572 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16562.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16566.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16568.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16570.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16572.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}