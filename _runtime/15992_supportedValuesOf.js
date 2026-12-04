// === Module 15992: supportedValuesOf ===

// Module 15992 (supportedValuesOf)
import _mod15993 from "module_15993" /* 15993 */;
import collations from "collations" /* 15995 */;
import _mod15997 from "module_15997" /* 15997 */;
import _mod15999 from "module_15999" /* 15999 */;
import _mod16001 from "module_16001" /* 16001 */;
import _mod16003 from "module_16003" /* 16003 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15993.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15997.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15999.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16001.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16003.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}