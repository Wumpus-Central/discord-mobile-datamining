// === Module 16381: supportedValuesOf ===

// Module 16381 (supportedValuesOf)
import _mod16382 from "module_16382" /* 16382 */;
import collations from "collations" /* 16384 */;
import _mod16386 from "module_16386" /* 16386 */;
import _mod16388 from "module_16388" /* 16388 */;
import _mod16390 from "module_16390" /* 16390 */;
import _mod16392 from "module_16392" /* 16392 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16382.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16386.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16388.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16390.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16392.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}