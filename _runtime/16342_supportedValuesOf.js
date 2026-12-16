// === Module 16342: supportedValuesOf ===

// Module 16342 (supportedValuesOf)
import _mod16343 from "module_16343" /* 16343 */;
import collations from "collations" /* 16345 */;
import _mod16347 from "module_16347" /* 16347 */;
import _mod16349 from "module_16349" /* 16349 */;
import _mod16351 from "module_16351" /* 16351 */;
import _mod16353 from "module_16353" /* 16353 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16343.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16347.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16349.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16351.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16353.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}