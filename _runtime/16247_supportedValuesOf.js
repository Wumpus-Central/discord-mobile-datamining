// === Module 16247: supportedValuesOf ===

// Module 16247 (supportedValuesOf)
import _mod16248 from "module_16248" /* 16248 */;
import collations from "collations" /* 16250 */;
import _mod16252 from "module_16252" /* 16252 */;
import _mod16254 from "module_16254" /* 16254 */;
import _mod16256 from "module_16256" /* 16256 */;
import _mod16258 from "module_16258" /* 16258 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16248.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16252.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16254.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16256.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16258.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}