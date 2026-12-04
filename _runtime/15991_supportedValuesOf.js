// === Module 15991: supportedValuesOf ===

// Module 15991 (supportedValuesOf)
import _mod15992 from "module_15992" /* 15992 */;
import collations from "collations" /* 15994 */;
import _mod15996 from "module_15996" /* 15996 */;
import _mod15998 from "module_15998" /* 15998 */;
import _mod16000 from "module_16000" /* 16000 */;
import _mod16002 from "module_16002" /* 16002 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15992.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15996.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15998.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16000.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16002.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}