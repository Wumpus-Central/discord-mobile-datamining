// === Module 16251: supportedValuesOf ===

// Module 16251 (supportedValuesOf)
import _mod16252 from "module_16252" /* 16252 */;
import collations from "collations" /* 16254 */;
import _mod16256 from "module_16256" /* 16256 */;
import _mod16258 from "module_16258" /* 16258 */;
import _mod16260 from "module_16260" /* 16260 */;
import _mod16262 from "module_16262" /* 16262 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16252.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16256.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16258.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16260.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16262.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}