// === Module 16132: supportedValuesOf ===

// Module 16132 (supportedValuesOf)
import _mod16133 from "module_16133" /* 16133 */;
import collations from "collations" /* 16135 */;
import _mod16137 from "module_16137" /* 16137 */;
import _mod16139 from "module_16139" /* 16139 */;
import _mod16141 from "module_16141" /* 16141 */;
import _mod16143 from "module_16143" /* 16143 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16133.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16137.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16139.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16141.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16143.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}