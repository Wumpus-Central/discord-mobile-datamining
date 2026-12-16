// === Module 16340: supportedValuesOf ===

// Module 16340 (supportedValuesOf)
import _mod16341 from "module_16341" /* 16341 */;
import collations from "collations" /* 16343 */;
import _mod16345 from "module_16345" /* 16345 */;
import _mod16347 from "module_16347" /* 16347 */;
import _mod16349 from "module_16349" /* 16349 */;
import _mod16351 from "module_16351" /* 16351 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16341.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16345.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16347.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16349.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16351.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}