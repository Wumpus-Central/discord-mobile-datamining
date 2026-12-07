// === Module 16119: supportedValuesOf ===

// Module 16119 (supportedValuesOf)
import _mod16120 from "module_16120" /* 16120 */;
import collations from "collations" /* 16122 */;
import _mod16124 from "module_16124" /* 16124 */;
import _mod16126 from "module_16126" /* 16126 */;
import _mod16128 from "module_16128" /* 16128 */;
import _mod16130 from "module_16130" /* 16130 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16120.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16124.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16126.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16128.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16130.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}