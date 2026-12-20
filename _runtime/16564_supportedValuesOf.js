// === Module 16564: supportedValuesOf ===

// Module 16564 (supportedValuesOf)
import _mod16565 from "module_16565" /* 16565 */;
import collations from "collations" /* 16567 */;
import _mod16569 from "module_16569" /* 16569 */;
import _mod16571 from "module_16571" /* 16571 */;
import _mod16573 from "module_16573" /* 16573 */;
import _mod16575 from "module_16575" /* 16575 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16565.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16569.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16571.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16573.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16575.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}