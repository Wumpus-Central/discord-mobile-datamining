// === Module 16327: supportedValuesOf ===

// Module 16327 (supportedValuesOf)
import _mod16328 from "module_16328" /* 16328 */;
import collations from "collations" /* 16330 */;
import _mod16332 from "module_16332" /* 16332 */;
import _mod16334 from "module_16334" /* 16334 */;
import _mod16336 from "module_16336" /* 16336 */;
import _mod16338 from "module_16338" /* 16338 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16328.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16332.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16334.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16336.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16338.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}