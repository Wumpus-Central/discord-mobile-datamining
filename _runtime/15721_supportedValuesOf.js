// === Module 15721: supportedValuesOf ===

// Module 15721 (supportedValuesOf)
import _mod15722 from "module_15722" /* 15722 */;
import collations from "collations" /* 15724 */;
import _mod15726 from "module_15726" /* 15726 */;
import _mod15728 from "module_15728" /* 15728 */;
import _mod15730 from "module_15730" /* 15730 */;
import _mod15732 from "module_15732" /* 15732 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15722.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15726.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15728.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod15730.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod15732.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}