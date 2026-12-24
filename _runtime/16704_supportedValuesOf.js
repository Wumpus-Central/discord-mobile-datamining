// === Module 16704: supportedValuesOf ===

// Module 16704 (supportedValuesOf)
import _mod16705 from "module_16705" /* 16705 */;
import collations from "collations" /* 16707 */;
import _mod16709 from "module_16709" /* 16709 */;
import _mod16711 from "module_16711" /* 16711 */;
import _mod16713 from "module_16713" /* 16713 */;
import _mod16715 from "module_16715" /* 16715 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16705.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16709.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16711.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16713.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16715.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}